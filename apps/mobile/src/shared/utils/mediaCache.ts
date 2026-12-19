import {
  dropEntry,
  emptyMediaIndex,
  evictOverLimit,
  findEntry,
  markChecked,
  mediaFile,
  newEntry,
  parseIndex,
  serializeIndex,
  totalSize,
  touchEntry,
  unchanged,
  upsertEntry,
} from "./mediaCachePolicy";
import type {
  CacheContext,
  CacheState,
  MediaCache,
  MediaCacheEntry,
  MediaCacheLimits,
  MediaCacheStats,
  MediaCacheStore,
  MediaHead,
} from "../types/utils/mediaCache";

const flushDelayMs = 2000;

/** Persistent media memory: downloads once, serves local files, evicts the least recently used. */
export function createMediaCache(store: MediaCacheStore, limits: MediaCacheLimits): MediaCache {
  const context: CacheContext = { state: cacheState(), store, limits };
  return { ...cacheCore(context), ...cacheSync(context) };
}

function cacheState(): CacheState {
  const state = { index: emptyMediaIndex, loaded: false, writing: Promise.resolve() };
  return { ...state, pending: new Map(), pinned: new Map(), flushTimer: null };
}

function cacheCore(context: CacheContext) {
  return {
    load: () => load(context),
    cached: (uri: string) => cached(context, uri),
    resolve: (uri: string) => resolveMedia(context, uri),
    release: (uri: string) => releaseMedia(context, uri),
  };
}

function cacheSync(context: CacheContext) {
  return {
    syncRecent: () => syncRecent(context),
    flush: () => flush(context),
    stats: () => cacheStats(context.state),
    clear: () => clearCache(context),
  };
}

async function load(context: CacheContext): Promise<void> {
  const { state, store } = context;
  if (state.loaded) return;
  state.loaded = true;
  state.index = parseIndex(await store.readIndex());
}

function cached(context: CacheContext, uri: string): string | null {
  const entry = findEntry(context.state.index, mediaFile(uri));
  return entry ? context.store.localUri(entry.file) : null;
}

async function resolveMedia(context: CacheContext, uri: string): Promise<string | null> {
  const { state, store } = context;
  await load(context);
  const file = mediaFile(uri);
  const entry = findEntry(state.index, file);
  if (entry && (await store.exists(file))) return useEntry(context, entry);
  if (entry) state.index = dropEntry(state.index, file);
  return downloadAndPin(context, uri);
}

async function downloadAndPin(context: CacheContext, uri: string): Promise<string | null> {
  const file = mediaFile(uri);
  const local = await downloadMedia(context, uri);
  if (local === null) return null;
  pin(context.state, file);
  await enforce(context);
  return local;
}

function useEntry(context: CacheContext, entry: MediaCacheEntry): string {
  const { state, store } = context;
  pin(state, entry.file);
  state.index = touchEntry(state.index, entry.file, Date.now());
  scheduleFlush(context);
  return store.localUri(entry.file);
}

function downloadMedia(context: CacheContext, uri: string): Promise<string | null> {
  const { state } = context;
  const running = state.pending.get(uri);
  if (running !== undefined) return running;
  const task = downloadNow(context, uri).finally(() => state.pending.delete(uri));
  state.pending.set(uri, task);
  return task;
}

async function downloadNow(context: CacheContext, uri: string): Promise<string | null> {
  const { store } = context;
  const file = mediaFile(uri);
  try {
    return await storeEntry(context, uri, file);
  } catch {
    await store.remove(file).catch(noop);
    return null;
  }
}

async function storeEntry(context: CacheContext, uri: string, file: string): Promise<string> {
  const { state, store } = context;
  const head = store.head(uri, null).catch(() => null);
  const size = await store.download(uri, file);
  const entry = newEntry(uri, file, size, await head, Date.now());
  state.index = upsertEntry(state.index, entry);
  return store.localUri(file);
}

async function enforce(context: CacheContext): Promise<void> {
  const { state, store, limits } = context;
  const result = evictOverLimit(state.index, limits, new Set(state.pinned.keys()));
  state.index = result.index;
  for (const entry of result.removed) await store.remove(entry.file);
  await flush(context);
}

function pin(state: CacheState, file: string): void {
  state.pinned.set(file, (state.pinned.get(file) ?? 0) + 1);
}

function unpin(state: CacheState, file: string): void {
  const count = (state.pinned.get(file) ?? 0) - 1;
  if (count > 0) state.pinned.set(file, count);
  else state.pinned.delete(file);
}

function releaseMedia(context: CacheContext, uri: string): void {
  const { state, limits } = context;
  unpin(state, mediaFile(uri));
  if (overLimit(state, limits)) void enforce(context);
  scheduleFlush(context);
}

function overLimit(state: CacheState, limits: MediaCacheLimits): boolean {
  const bytes = totalSize(state.index);
  return bytes > limits.maxBytes || state.index.entries.length > limits.maxEntries;
}

async function syncRecent(context: CacheContext): Promise<void> {
  await load(context);
  for (const entry of recentEntries(context)) await syncEntry(context, entry).catch(noop);
  await flush(context);
}

function recentEntries(context: CacheContext): MediaCacheEntry[] {
  const { state, limits } = context;
  const entries = [...state.index.entries];
  return entries
    .sort((left, right) => right.lastAccess - left.lastAccess)
    .slice(0, limits.syncEntries);
}

async function syncEntry(context: CacheContext, entry: MediaCacheEntry): Promise<void> {
  const { state, store } = context;
  if (state.pinned.has(entry.file)) return;
  const head = await store.head(entry.uri, entry.etag);
  if (head === null) return;
  if (unchanged(entry, head)) return markSynced(context, entry.file, head);
  await refreshEntry(context, entry, head);
}

function markSynced(context: CacheContext, file: string, head: MediaHead): void {
  context.state.index = markChecked(context.state.index, file, head, Date.now());
}

async function refreshEntry(context: CacheContext, entry: MediaCacheEntry, head: MediaHead) {
  const size = await replaceFile(context, entry);
  if (size === null) return;
  context.state.index = upsertEntry(context.state.index, freshEntry(entry, size, head));
}

function freshEntry(entry: MediaCacheEntry, size: number, head: MediaHead): MediaCacheEntry {
  return newEntry(entry.uri, entry.file, size, head, Date.now());
}

async function replaceFile(context: CacheContext, entry: MediaCacheEntry): Promise<number | null> {
  const { state, store } = context;
  const next = `${entry.file}.new`;
  const size = await store.download(entry.uri, next);
  if (state.pinned.has(entry.file)) return discard(store, next);
  await store.remove(entry.file);
  await store.move(next, entry.file);
  return size;
}

async function discard(store: MediaCacheStore, file: string): Promise<null> {
  await store.remove(file).catch(noop);
  return null;
}

function flush(context: CacheContext): Promise<void> {
  const { state } = context;
  state.writing = state.writing.then(
    () => writeIndex(context),
    () => writeIndex(context),
  );
  return state.writing;
}

function writeIndex(context: CacheContext): Promise<void> {
  return context.store.writeIndex(serializeIndex(context.state.index));
}

function scheduleFlush(context: CacheContext): void {
  const { state } = context;
  if (state.flushTimer !== null) return;
  state.flushTimer = setTimeout(() => {
    state.flushTimer = null;
    void flush(context);
  }, flushDelayMs);
}

function cacheStats(state: CacheState): MediaCacheStats {
  return { entries: state.index.entries.length, bytes: totalSize(state.index) };
}

async function clearCache(context: CacheContext): Promise<void> {
  const { state, store } = context;
  for (const entry of state.index.entries) await store.remove(entry.file);
  state.index = emptyMediaIndex;
  await flush(context);
}

function noop(): void {}
