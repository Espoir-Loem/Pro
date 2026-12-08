import type { Animated } from "react-native";

export type TransitionBlurState = {
  opacity: Animated.Value;
  pulse: () => void;
};
