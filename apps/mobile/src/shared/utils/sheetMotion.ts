const rubberBandCoefficient = 0.55;
const rubberBandRange = 200;
const dismissDistanceRatio = 1 / 3;
const dismissVelocity = 800;
const keepVelocity = -500;

/** iOS spring used to present and dismiss the sheet without overshoot. */
export const sheetSpring = { duration: 500, dampingRatio: 1 };

/** Spring used when a drag hands off to physics, with a light settle. */
export const sheetReleaseSpring = { duration: 450, dampingRatio: 0.85 };

/** Short settle used when the system asks for reduced motion. */
export const sheetReducedSpring = { duration: 200, dampingRatio: 1 };

/** Maps the finger translation to the sheet offset, resisting upward pulls like UIScrollView. */
export function sheetDragOffset(translation: number): number {
  "worklet";
  if (translation >= 0) return translation;
  const pulled = -translation;
  const resisted =
    (1 - 1 / ((pulled * rubberBandCoefficient) / rubberBandRange + 1)) * rubberBandRange;
  return -resisted;
}

/** Dismisses on a downward fling or past a third of the sheet, never on an upward fling. */
export function shouldDismissSheet(offset: number, velocity: number, height: number): boolean {
  "worklet";
  if (velocity < keepVelocity) return false;
  if (velocity > dismissVelocity) return true;
  return offset > height * dismissDistanceRatio;
}

/** Backdrop opacity derived from the sheet offset so both always move together. */
export function sheetBackdropOpacity(offset: number, height: number): number {
  "worklet";
  const progress = 1 - offset / height;
  return Math.min(1, Math.max(0, progress));
}
