import { sharedDocuments } from "../data/documents";
import type { SharedDocument } from "../types";

export const photoLimit = 4;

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
