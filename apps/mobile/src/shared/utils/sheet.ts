import type { CornerRadii } from "../types/utils/squircle";
import { radius } from "./theme";

const fallbackSheetRadius = radius.lg;

/** Sheet corners: the screen's own radius on top, square at the bottom edge. */
export function sheetRadii(screenCornerRadius: number | null): CornerRadii {
  const top = screenCornerRadius ?? fallbackSheetRadius;
  return { topLeft: top, topRight: top, bottomRight: 0, bottomLeft: 0 };
}

export function sheetHeaderClass(hasTabs: boolean): string {
  return hasTabs
    ? "mb-3 flex-row items-center justify-between gap-[8px] border-b border-line"
    : "mb-3 flex-row items-center justify-end border-b border-line";
}

const minBottomPadding = 16;

/** Bottom padding that keeps the sheet content clear of the system navigation bar. */
export function sheetBottomPadding(bottomInset: number) {
  return { paddingBottom: Math.max(minBottomPadding, bottomInset) };
}
