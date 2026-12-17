import { useEffect } from "react";
import { Text, useWindowDimensions, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { frameHeightForWidth } from "../utils/cameraOptions";
import type { CameraGuidesProps, CountdownBadgeProps } from "../types/components/CreatePage";

/** Composition guides of the viewfinder: thirds grid and selected frame ratio. */
export function CameraGuides({ grid, ratio }: CameraGuidesProps) {
  const { width } = useWindowDimensions();
  const frameHeight = frameHeightForWidth(width, ratio);
  return (
    <View className="absolute inset-0" pointerEvents="none">
      {grid ? <GridLines /> : null}
      {ratio !== "full" ? (
        <View className="absolute inset-0 items-center justify-center">
          <View
            style={{ width, height: frameHeight }}
            className="rounded-md border-2 border-play/80"
          />
        </View>
      ) : null}
    </View>
  );
}

function GridLines() {
  return (
    <>
      <View className="absolute bottom-0 top-0 w-px bg-white/25" style={{ left: "33.33%" }} />
      <View className="absolute bottom-0 top-0 w-px bg-white/25" style={{ left: "66.66%" }} />
      <View className="absolute left-0 right-0 h-px bg-white/25" style={{ top: "33.33%" }} />
      <View className="absolute left-0 right-0 h-px bg-white/25" style={{ top: "66.66%" }} />
    </>
  );
}

/** Seconds left before the capture, pulsing on each tick unless motion is reduced. */
export function CountdownBadge({ left }: CountdownBadgeProps) {
  const scale = useSharedValue(1);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    scale.value = 0.85;
    scale.value = withSpring(1, { damping: 16, stiffness: 320 });
  }, [left, reduce, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <View className="absolute inset-0 items-center justify-center" pointerEvents="none">
      <Animated.View style={style}>
        <Text className="text-7xl font-extrabold text-play">{left}</Text>
      </Animated.View>
    </View>
  );
}
