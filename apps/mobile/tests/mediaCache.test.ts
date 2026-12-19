import { beforeEach, expect, it } from "vitest";
import { createMediaCache } from "../src/shared/utils/mediaCache";
import { mediaFile } from "../src/shared/utils/mediaCachePolicy";
import type { MediaCacheStore, MediaHead } from "../src/shared/types/utils/mediaCache";

const uri = "https://cdn.test/clip.mp4";
const other = "https://cdn.test/autre.mp4";
const limits = { maxBytes: 100, maxEntries: 10, syncEntries: 10 };
const files = new Map<string, number>();
const heads = new Map<string, MediaHead>();
let index: string | null = null;

const store: MediaCacheStore = {
  readIndex: async () => index,
  writeIndex: async (json) => {
    index = json;
  },
  exists: async (file) => files.has(file),
  download: async (source, file) => downloadFile(source, file),
  remove: async (file) => {
    files.delete(file);
  },
  move: async (from, to) => moveFile(from, to),
  localUri: (file) => `file:///cache/${file}`,
  head: async (source) => heads.get(source) ?? null,
};

function downloadFile(source: string, file: string): number {
  const head = heads.get(source);
  if (!head) throw new Error("hors ligne");
  const size = head.size ?? 10;
  files.set(file, size);
  return size;
}

function moveFile(from: string, to: string): void {
  const size = files.get(from);
  files.delete(from);
  if (size !== undefined) files.set(to, size);
}

function head(size: number, etag = "e1"): MediaHead {
  return { notModified: false, etag, modifiedAt: null, size };
}

beforeEach(() => {
  files.clear();
  heads.clear();
  index = null;
});

it("télécharge une source distante une seule fois puis la sert en local", async () => {
  heads.set(uri, head(40));
  const cache = createMediaCache(store, limits);
  const first = await cache.resolve(uri);
  const second = await cache.resolve(uri);
  expect(first).toBe(second);
  expect(first).toBe(`file:///cache/${mediaFile(uri)}`);
  expect(files.size).toBe(1);
});

it("partage un seul téléchargement entre deux demandes simultanées", async () => {
  heads.set(uri, head(40));
  const cache = createMediaCache(store, limits);
  const [first, second] = await Promise.all([cache.resolve(uri), cache.resolve(uri)]);
  expect(first).toBe(second);
  expect(files.size).toBe(1);
});

it("garde le contenu déjà lu hors ligne", async () => {
  heads.set(uri, head(40));
  const cache = createMediaCache(store, limits);
  await cache.resolve(uri);
  heads.delete(uri);
  expect(await cache.resolve(uri)).toBe(`file:///cache/${mediaFile(uri)}`);
});

it("ne sert rien hors ligne sans copie locale", async () => {
  const cache = createMediaCache(store, limits);
  expect(await cache.resolve(uri)).toBeNull();
});

it("supprime le plus ancien quand la limite est atteinte", async () => {
  const cache = createMediaCache(store, { ...limits, maxBytes: 30 });
  heads.set(uri, head(20));
  heads.set(other, head(20));
  await cache.resolve(uri);
  cache.release(uri);
  await cache.resolve(other);
  expect(files.has(mediaFile(uri))).toBe(false);
  expect(files.has(mediaFile(other))).toBe(true);
});

it("garde le contenu en cours de lecture malgré la limite", async () => {
  const cache = createMediaCache(store, { ...limits, maxBytes: 30 });
  heads.set(uri, head(20));
  heads.set(other, head(20));
  await cache.resolve(uri);
  await cache.resolve(other);
  expect(files.size).toBe(2);
  cache.release(uri);
  expect(files.has(mediaFile(uri))).toBe(false);
});

it("resynchronise une copie distante changée", async () => {
  heads.set(uri, head(20));
  const cache = createMediaCache(store, limits);
  await cache.resolve(uri);
  cache.release(uri);
  heads.set(uri, head(40, "e2"));
  await cache.syncRecent();
  expect(files.get(mediaFile(uri))).toBe(40);
});

it("garde la copie locale quand la synchronisation échoue", async () => {
  heads.set(uri, head(20));
  const cache = createMediaCache(store, limits);
  await cache.resolve(uri);
  cache.release(uri);
  heads.delete(uri);
  await cache.syncRecent();
  expect(files.get(mediaFile(uri))).toBe(20);
});

it("relit l'index après un redémarrage", async () => {
  heads.set(uri, head(20));
  const first = createMediaCache(store, limits);
  await first.resolve(uri);
  first.release(uri);
  await first.flush();
  const second = createMediaCache(store, limits);
  expect(await second.resolve(uri)).toBe(`file:///cache/${mediaFile(uri)}`);
  expect(files.size).toBe(1);
});
