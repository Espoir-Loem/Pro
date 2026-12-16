import { useAnimatedStyle, withTiming } from "react-native-reanimated";
import type { ScaleLevel } from "../types/hooks/useScaledStyle";

const open: ScaleLevel = { scale: 0.9, radius: 24 };
const closed: ScaleLevel = { scale: 1, radius: 0 };
const timing = { duration: 220 };

/** Style of the content behind a sheet: shrinks and rounds while the sheet is active. */
export function useScaledStyle(scaled: boolean) {
  return useAnimatedStyle(() => {
    const level = scaled ? open : closed;
    return {
      transform: [{ scale: withTiming(level.scale, timing) }],
      borderRadius: withTiming(level.radius, timing),
    };
  }, [scaled]);
}
