import { space } from "./theme";

export const headerActionsHeight = 56;

export function headerBarHeight(): number {
  return space.md + headerActionsHeight + space.sm;
}

export function headerPadding(topInset: number): number {
  return topInset + headerBarHeight();
}
