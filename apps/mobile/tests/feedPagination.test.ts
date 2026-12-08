import { expect, it } from "vitest";
import { videos } from "../src/shared/data";
import { appendPage } from "../src/shared/utils/feedPagination";
import type { Video } from "../src/shared/types";

it("ajoute une page complète sans modifier les entrées", testNoMutation);
it("conserve l'ordre cyclique de la source", testCyclicOrder);
it("crée des identifiants uniques sans perdre les champs", testUniqueIds);
it("retourne l'état courant quand la source est vide", testEmptySource);

function testNoMutation() {
  const source = videos.slice(0, 2).map((video) => ({ ...video }));
  const current = source.map((video) => ({ ...video }));
  const sourceBefore = structuredClone(source);
  const currentBefore = structuredClone(current);
  const next = appendPage(source, current);
  expect(next).toHaveLength(4);
  expect(source).toEqual(sourceBefore);
  expect(current).toEqual(currentBefore);
}

function testCyclicOrder() {
  const next = appendPage(videos, videos);
  expect(next.slice(0, videos.length).map((video) => video.id)).toEqual(
    videos.map((video) => video.id),
  );
  expect(next.slice(videos.length).map((video) => stripSuffix(video.id))).toEqual(
    videos.map((video) => video.id),
  );
}

function testUniqueIds() {
  const next = appendPage(videos, videos);
  const ids = next.map((video) => video.id);
  const first = required(videos[0]);
  expect(new Set(ids).size).toBe(ids.length);
  expect(next[videos.length]).toEqual({ ...first, id: `${first.id}-${videos.length}` });
}

function testEmptySource() {
  const current: Video[] = [];
  expect(appendPage([], current)).toBe(current);
  expect(appendPage([], videos)).toBe(videos);
}

function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Valeur absente");
  return value;
}

function stripSuffix(id: string) {
  return id.slice(0, id.lastIndexOf("-"));
}
