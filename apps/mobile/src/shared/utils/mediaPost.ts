import { sharedDocuments } from "../data/documents";
import type { PlaceholderKey, SharedDocument } from "../types";

export const photoLimit = 4;

/** Selected photos with one added or removed, never more than the limit. */
export function togglePhoto(photos: PlaceholderKey[], key: PlaceholderKey): PlaceholderKey[] {
  if (photos.includes(key)) return photos.filter((photo) => photo !== key);
  return photos.length < photoLimit ? [...photos, key] : photos;
}

/** "1 photo" or "N photos". */
export function photoCountLabel(count: number): string {
  return `${count} photo${count > 1 ? "s" : ""}`;
}

/** Kind, format and page count of a shared document. */
export function documentMeta(document: SharedDocument): string {
  return `${document.kind} · PDF · ${document.pages} page${document.pages > 1 ? "s" : ""}`;
}

/** Sample document with this id, or null. */
export function documentOf(id: string): SharedDocument | null {
  return sharedDocuments.find((document) => document.id === id) ?? null;
}
