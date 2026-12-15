import { useAnimatedStyle } from "react-native-reanimated";
import { sheetBackdropOpacity } from "../utils/sheetMotion";
import type { SheetMotionValues } from "../types/hooks/useSheetMotion";

/** Card and backdrop styles derived from the same offset, so they never drift apart. */
export function useSheetStyles({ offset, height }: Pick<SheetMotionValues, "offset" | "height">) {
  const card = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));
  const backdrop = useAnimatedStyle(() => ({
    opacity: sheetBackdropOpacity(offset.value, height),
  }));
  return { card, backdrop };
}
