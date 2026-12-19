import type {
  Eviction,
  EvictionState,
  MediaCacheEntry,
  MediaCacheIndex,
  MediaCacheLimits,
  MediaHead,
  MediaSource,
  ResolvedMediaSource,
} from "../types/utils/mediaCache";

export const mediaCacheVersion = 1;
export const emptyMediaIndex: MediaCacheIndex = { version: mediaCacheVersion, entries: [] };

const maxIndexedEntries = 2000;
const extensionPattern = /\.([a-z0-9]{1,8})$/i;
const queryPattern = /[?#]/;

/** Stable file name of a remote source: a hash plus its extension. */
export function mediaFile(uri: string): string {
  return `${hash(uri).toString(36)}${extension(uri)}`;
}

function extension(uri: string): string {
  const path = uri.split(queryPattern)[0] ?? "";
  const match = extensionPattern.exec(path)?.[1];
  return match ? `.${match.toLowerCase()}` : "";
}

function hash(value: string): number {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result = Math.imul(result ^ value.charCodeAt(index), 16777619);
  }
  return result >>> 0;
}

export function findEntry(index: MediaCacheIndex, file: string): MediaCacheEntry | undefined {
  return index.entries.find((entry) => entry.file === file);
}

export function totalSize(index: MediaCacheIndex): number {
  return index.entries.reduce((sum, entry) => sum + entry.size, 0);
}

export function upsertEntry(index: MediaCacheIndex, entry: MediaCacheEntry): MediaCacheIndex {
  const entries = index.entries.filter((item) => item.file !== entry.file);
  return { ...index, entries: [...entries, entry] };
}

export function dropEntry(index: MediaCacheIndex, file: string): MediaCacheIndex {
  return { ...index, entries: index.entries.filter((entry) => entry.file !== file) };
}

export function touchEntry(index: MediaCacheIndex, file: string, now: number): MediaCacheIndex {
  return mapEntry(index, file, (entry) => ({ ...entry, lastAccess: now }));
}

export function markChecked(
  index: MediaCacheIndex,
  file: string,
  head: MediaHead,
  now: number,
): MediaCacheIndex {
  return mapEntry(index, file, (entry) => checkedEntry(entry, head, now));
}

function checkedEntry(entry: MediaCacheEntry, head: MediaHead, now: number): MediaCacheEntry {
  return {
    ...entry,
    checkedAt: now,
    etag: head.etag ?? entry.etag,
    modifiedAt: head.modifiedAt ?? entry.modifiedAt,
  };
}

function mapEntry(
  index: MediaCacheIndex,
  file: string,
  update: (entry: MediaCacheEntry) => MediaCacheEntry,
): MediaCacheIndex {
  return {
    ...index,
    entries: index.entries.map((entry) => (entry.file === file ? update(entry) : entry)),
  };
}

export function newEntry(
  uri: string,
  file: string,
  size: number,
  head: MediaHead | null,
  now: number,
): MediaCacheEntry {
  return { ...validators(head), uri, file, size, lastAccess: now, checkedAt: now };
}

function validators(head: MediaHead | null) {
  return { etag: head?.etag ?? null, modifiedAt: head?.modifiedAt ?? null };
}

/** Whether a remote copy still matches the cached validators. */
export function unchanged(entry: MediaCacheEntry, head: MediaHead): boolean {
  if (head.notModified) return true;
  if (head.etag && entry.etag) return head.etag === entry.etag;
  if (head.modifiedAt && entry.modifiedAt) return head.modifiedAt === entry.modifiedAt;
  if (head.size !== null) return head.size === entry.size;
  return true;
}

export function evictOverLimit(
  index: MediaCacheIndex,
  limits: MediaCacheLimits,
  keep: ReadonlySet<string>,
): Eviction {
  const state = evictionState(index, keep);
  evictUntilFits(state, limits, oldestFirst(index));
  return { index: keptIndex(index, state.kept), removed: state.removed };
}

function evictUntilFits(
  state: EvictionState,
  limits: MediaCacheLimits,
  entries: MediaCacheEntry[],
): void {
  for (const entry of entries) {
    if (fits(state, limits)) return;
    evictOne(state, entry);
  }
}

function evictionState(index: MediaCacheIndex, keep: ReadonlySet<string>): EvictionState {
  const files = index.entries.map((entry) => entry.file);
  return { bytes: totalSize(index), kept: new Set(files), removed: [], keep };
}

function oldestFirst(index: MediaCacheIndex): MediaCacheEntry[] {
  return [...index.entries].sort((left, right) => left.lastAccess - right.lastAccess);
}

function fits(state: EvictionState, limits: MediaCacheLimits): boolean {
  return state.bytes <= limits.maxBytes && state.kept.size <= limits.maxEntries;
}

function evictOne(state: EvictionState, entry: MediaCacheEntry): void {
  if (state.keep.has(entry.file)) return;
  state.kept.delete(entry.file);
  state.removed.push(entry);
  state.bytes -= entry.size;
}

function keptIndex(index: MediaCacheIndex, kept: ReadonlySet<string>): MediaCacheIndex {
  return { ...index, entries: index.entries.filter((entry) => kept.has(entry.file)) };
}

export function parseIndex(json: string | null): MediaCacheIndex {
  if (json === null) return emptyMediaIndex;
  try {
    return sanitizeIndex(JSON.parse(json));
  } catch {
    return emptyMediaIndex;
  }
}

export function serializeIndex(index: MediaCacheIndex): string {
  return JSON.stringify(index);
}

function sanitizeIndex(value: unknown): MediaCacheIndex {
  if (!isObject(value) || !Array.isArray(value.entries)) return emptyMediaIndex;
  const entries = value.entries.slice(0, maxIndexedEntries).map(sanitizeEntry);
  return { version: mediaCacheVersion, entries: entries.filter(isEntry) };
}

function sanitizeEntry(value: unknown): MediaCacheEntry | null {
  if (!isObject(value)) return null;
  const file = typeof value.file === "string" ? safeName(value.file) : "";
  const size = typeof value.size === "number" && Number.isFinite(value.size) ? value.size : -1;
  if (file.length === 0 || size < 0) return null;
  return entryFrom(value, file, size);
}

function entryFrom(value: Record<string, unknown>, file: string, size: number): MediaCacheEntry {
  return { ...entryMeta(value), file, size };
}

function entryMeta(value: Record<string, unknown>) {
  return {
    uri: safeUri(value.uri),
    etag: text(value.etag),
    modifiedAt: text(value.modifiedAt),
    lastAccess: stamp(value.lastAccess),
    checkedAt: stamp(value.checkedAt),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function text(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function stamp(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function safeUri(value: unknown): string {
  return typeof value === "string" ? value.slice(0, 2048) : "";
}

function safeName(name: string): string {
  return name.replace(/[^a-z0-9._-]/gi, "").replace(/^\.+/, "");
}

function isEntry(value: MediaCacheEntry | null): value is MediaCacheEntry {
  return value !== null;
}

/** Source ready without any download: a bundled id or an already local URI. */
export function immediateMedia(source: MediaSource): ResolvedMediaSource {
  if (source === null || source === undefined) return null;
  if (typeof source === "number") return source;
  return isRemoteMedia(source) ? null : source;
}

/** Whether a source is fetched over the network and belongs in the persistent cache. */
export function isRemoteMedia(source: MediaSource): source is string {
  if (typeof source !== "string") return false;
  return source.startsWith("http://") || source.startsWith("https://");
}
