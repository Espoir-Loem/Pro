import type { Animated } from "react-native";

export function tabBarStyle(progress: Animated.Value) {
  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [80, 0] });
  return { opacity: progress, transform: [{ translateY }] };
}
