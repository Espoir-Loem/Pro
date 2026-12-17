import { sharedDocuments } from "../data/documents";
import type { SharedDocument } from "../types";

export const photoLimit = 4;

/** "1 photo" or "N photos". */
export function photoCountLabel(count: number): string {
  return `${count} photo${count > 1 ? "s" : ""}`;
}

/** Kind, format and page count or size of a shared document. */
export function documentMeta(document: SharedDocument): string {
  return [document.kind, "PDF", documentDetail(document)].filter(Boolean).join(" · ");
}

function documentDetail({ pages, size }: SharedDocument): string {
  if (pages > 0) return `${pages} page${pages > 1 ? "s" : ""}`;
  return size === undefined ? "" : fileSizeLabel(size);
}

/** "512 Ko" or "2,4 Mo". */
export function fileSizeLabel(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} Mo`;
}

/** Samples first, then the PDFs imported in this draft. */
export function availableDocuments(imported: SharedDocument[]): SharedDocument[] {
  return [...sharedDocuments, ...imported];
}

/** Document with this id among the samples and the imported ones, or null. */
export function documentOf(id: string, imported: SharedDocument[] = []): SharedDocument | null {
  return (
    sharedDocuments.find((document) => document.id === id) ??
    imported.find((document) => document.id === id) ??
    null
  );
}
