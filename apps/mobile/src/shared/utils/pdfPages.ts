/** Page numbers of a document, in reading order. */
export function pdfPages(count: number): number[] {
  return Array.from({ length: Math.max(0, count) }, (_, index) => index + 1);
}

/** Pages shown in the pager: the real ones, or one placeholder while the count is unknown. */
export function pdfPreviewPages(count: number): number[] {
  const pages = pdfPages(count);
  return pages.length > 0 ? pages : [1];
}

/** Caption of a page: its position, or a pending preview for an unopened file. */
export function pdfPageLabel(page: number, total: number): string {
  return total > 0 ? `Page ${page} / ${total}` : "Aperçu à venir";
}

/** Stable key for a PDF page number. */
export function pdfPageKey(page: number): string {
  return String(page);
}
