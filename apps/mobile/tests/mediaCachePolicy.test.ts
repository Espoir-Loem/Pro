import { expect, it } from "vitest";
import {
  emptyMediaIndex,
  evictOverLimit,
  findEntry,
  immediateMedia,
  isRemoteMedia,
  mediaFile,
  newEntry,
  parseIndex,
  touchEntry,
  totalSize,
  unchanged,
  upsertEntry,
} from "../src/shared/utils/mediaCachePolicy";

const limits = { maxBytes: 100, maxEntries: 10, syncEntries: 5 };

function entry(file: string, size: number, lastAccess: number) {
  const uri = `https://cdn.test/${file}`;
  return { uri, file, size, etag: null, modifiedAt: null, lastAccess, checkedAt: 0 };
}

function indexOf(items: ReturnType<typeof entry>[]) {
  return items.reduce((index, item) => upsertEntry(index, item), emptyMediaIndex);
}

it("nomme un fichier de cache de façon stable et sûre", () => {
  const uri = "https://cdn.test/clip.mp4?token=abc";
  expect(mediaFile(uri)).toBe(mediaFile(uri));
  expect(mediaFile(uri).endsWith(".mp4")).toBe(true);
  expect(mediaFile(uri)).not.toContain("/");
  expect(mediaFile(uri)).not.toContain("?");
  expect(mediaFile(uri)).not.toBe(mediaFile("https://cdn.test/autre.mp4"));
});

it("supprime le contenu le moins récemment consulté en premier", () => {
  const index = indexOf([entry("a.mp4", 60, 1), entry("b.mp4", 60, 5), entry("c.mp4", 60, 9)]);
  const result = evictOverLimit(index, { ...limits, maxBytes: 130 }, new Set());
  expect(result.removed.map((item) => item.file)).toEqual(["a.mp4"]);
  expect(result.index.entries.map((item) => item.file)).toEqual(["b.mp4", "c.mp4"]);
});

it("ne supprime jamais un contenu en cours de lecture", () => {
  const index = indexOf([entry("a.mp4", 60, 1), entry("b.mp4", 60, 5)]);
  const result = evictOverLimit(index, { ...limits, maxBytes: 60 }, new Set(["a.mp4"]));
  expect(result.removed.map((item) => item.file)).toEqual(["b.mp4"]);
});

it("respecte aussi le nombre maximal de contenus", () => {
  const index = indexOf([entry("a.mp4", 1, 1), entry("b.mp4", 1, 2)]);
  const result = evictOverLimit(index, { ...limits, maxEntries: 1 }, new Set());
  expect(result.index.entries.map((item) => item.file)).toEqual(["b.mp4"]);
});

it("remonte un contenu consulté en tête de la mémoire", () => {
  const index = indexOf([entry("a.mp4", 10, 1), entry("b.mp4", 10, 2)]);
  const touched = touchEntry(index, "a.mp4", 7);
  expect(findEntry(touched, "a.mp4")?.lastAccess).toBe(7);
  expect(totalSize(touched)).toBe(20);
});

it("ignore un index illisible ou hostile", () => {
  expect(parseIndex("{pas du json")).toEqual(emptyMediaIndex);
  const parsed = parseIndex(JSON.stringify({ entries: [{ file: "../secret", size: 3 }] }));
  expect(parsed.entries.every((item) => !item.file.includes("/"))).toBe(true);
  const invalid = parseIndex(JSON.stringify({ entries: [{ file: "ok.mp4", size: "x" }] }));
  expect(invalid).toEqual(emptyMediaIndex);
});

it("reconnaît une copie distante inchangée", () => {
  const item = entry("a.mp4", 12, 1);
  expect(unchanged(item, { notModified: true, etag: null, modifiedAt: null, size: null })).toBe(
    true,
  );
  expect(unchanged(item, { notModified: false, etag: "e", modifiedAt: null, size: 12 })).toBe(true);
  expect(unchanged(item, { notModified: false, etag: "e", modifiedAt: null, size: 99 })).toBe(
    false,
  );
});

it("garde un nouveau contenu daté et validé", () => {
  const head = { notModified: false, etag: "e1", modifiedAt: "m1", size: 12 };
  const item = newEntry("https://cdn.test/a.mp4", "a.mp4", 12, head, 5);
  expect(item).toEqual({ ...entry("a.mp4", 12, 5), etag: "e1", modifiedAt: "m1", checkedAt: 5 });
});

it("distingue une source locale d'une source distante", () => {
  expect(isRemoteMedia("https://cdn.test/a.mp4")).toBe(true);
  expect(isRemoteMedia("file:///a.mp4")).toBe(false);
  expect(immediateMedia(42)).toBe(42);
  expect(immediateMedia("file:///a.mp4")).toBe("file:///a.mp4");
  expect(immediateMedia("https://cdn.test/a.mp4")).toBeNull();
});
