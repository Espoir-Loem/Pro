import { space } from "./theme";

export const headerIconSize = 44;
export const headerActionsPadding = 6;
export const headerActionsHeight = headerIconSize + headerActionsPadding * 2;

export function headerBarHeight(): number {
  return space.md + headerActionsHeight + space.sm;
}

export function headerPadding(topInset: number): number {
  return topInset + headerBarHeight();
}
