import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeyboardLift } from "../hooks/useKeyboardLift";
import type { KeyboardSpacerProps } from "../types/utils/keyboard";

/** Grows with the keyboard at the bottom of a sheet or page, pushing its field above it. */
export function KeyboardSpacer({ inset }: KeyboardSpacerProps) {
  const insets = useSafeAreaInsets();
  const lift = useKeyboardLift(inset ?? insets.bottom);
  const style = useAnimatedStyle(() => ({ height: lift.value }));
  return <Animated.View style={style} />;
}
