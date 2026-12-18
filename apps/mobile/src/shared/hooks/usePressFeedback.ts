import { useSharedValue, withTiming, useAnimatedStyle } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";

/** Timing config for a crisp, tactile press feel without any spring bounce. */
const pressTiming = { duration: 100 };

/** Returns animated press scale style and press handlers for tactile button feedback. */
export function usePressFeedback(activeScale = 0.95) {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return { ...pressHandlers(scale, activeScale), style };
}

function pressHandlers(scale: SharedValue<number>, activeScale: number) {
  return {
    onPressIn: () => (scale.value = withTiming(activeScale, pressTiming)),
    onPressOut: () => (scale.value = withTiming(1, pressTiming)),
  };
}
