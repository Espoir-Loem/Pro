import { use } from "react";
import { SheetDragContext } from "../utils/sheetDragContext";

/** Animated close of the enclosing sheet, or the given handler outside a sheet. */
export function useSheetDismiss(fallback: () => void): () => void {
  const sheet = use(SheetDragContext);
  return sheet?.close ?? fallback;
}
