import type { SharedDocument } from "../types";
import type { PickedPdf } from "../types/utils/documentAssets";

/** Imported PDF as a shared document: name without extension, size, page count unknown. */
export function pdfDocumentOf(asset: PickedPdf): SharedDocument {
  const document = {
    id: asset.uri,
    title: pdfTitle(asset.name),
    kind: "",
    pages: 0,
    uri: asset.uri,
  };
  return asset.size === undefined ? document : { ...document, size: asset.size };
}

/** "Rapport 2026.pdf" becomes "Rapport 2026". */
export function pdfTitle(name: string): string {
  return name.replace(/\.pdf$/i, "").trim() || name;
}
