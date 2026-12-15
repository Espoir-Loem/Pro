const lead = 2;

/** Left offsets of the oblique strokes covering a width, starting before the edge. */
export function hatchOffsets(width: number, step: number): number[] {
  if (width <= 0 || step <= 0) return [];
  const count = Math.floor(width / step) + lead + 1;
  return Array.from({ length: count }, (_, index) => (index - lead) * step);
}
