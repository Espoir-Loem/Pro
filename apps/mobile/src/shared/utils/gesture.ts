export function isRightSwipe(dx: number, dy: number): boolean {
  return dx > 12 && Math.abs(dx) > Math.abs(dy) * 1.5;
}
