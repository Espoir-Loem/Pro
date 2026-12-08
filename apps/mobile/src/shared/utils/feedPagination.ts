import type { Video } from "../types";

export function mergeNew(source: Video[], current: Video[]): Video[] {
  const known = new Set(current.map((video) => video.id));
  const head = source.findIndex((video) => known.has(video.id));
  const fresh = head < 0 ? source : source.slice(0, head);
  return fresh.length === 0 ? current : [...fresh, ...current];
}

export function appendPage(source: Video[], current: Video[]): Video[] {
  if (source.length === 0) return current;
  const additions = source.map((_, index) => clonedVideo(source, current, index));
  return [...current, ...additions];
}

function clonedVideo(source: Video[], current: Video[], index: number): Video {
  const originalIndex = (current.length + index) % source.length;
  const original = source[originalIndex];
  if (original === undefined) throw new Error("Source video missing");
  const id = `${original.id}-${current.length + index}`;
  return { ...original, id };
}
