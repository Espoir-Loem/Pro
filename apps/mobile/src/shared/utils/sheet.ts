import { radius } from "./theme";

const fallbackSheetRadius = radius.lg;

export function sheetCornerStyle(screenCornerRadius: number | null) {
  const radius = screenCornerRadius ?? fallbackSheetRadius;
  return { borderTopLeftRadius: radius, borderTopRightRadius: radius };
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
