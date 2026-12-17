import { getDocumentAsync } from "expo-document-picker";
import { pdfDocumentOf } from "./documentAssets";
import type { SharedDocument } from "../types";

/** Opens the system file picker, phone and cloud providers included, and returns the new PDFs. */
export async function pickPdfDocuments(known: SharedDocument[]): Promise<SharedDocument[]> {
  const result = await getDocumentAsync({
    type: "application/pdf",
    multiple: false,
    copyToCacheDirectory: true,
  });
  if (result.canceled) return [];
  const ids = known.map((document) => document.id);
  return result.assets.map(pdfDocumentOf).filter((document) => !ids.includes(document.id));
}
