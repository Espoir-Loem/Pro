import type { Animated } from "react-native";

export type CrossFade = {
  main: Animated.Value;
  back: Animated.Value;
  secondary: boolean;
};
