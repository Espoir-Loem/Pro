import { space } from "./theme";

export const headerIconSize = 34;
export const headerActionsPadding = 3;
export const headerActionsHeight = headerIconSize + headerActionsPadding * 2;
export const headerZIndex = 50;

export function headerBarHeight(): number {
  return space.md + headerActionsHeight + space.sm;
}

export function headerPadding(topInset: number): number {
  return topInset + headerBarHeight();
}
