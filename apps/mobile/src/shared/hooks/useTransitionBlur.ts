import { useCallback, useRef } from "react";
import { AccessibilityInfo, Animated } from "react-native";
import type { TransitionBlurState } from "../types/hooks/useTransitionBlur";

export function useTransitionBlur(): TransitionBlurState {
  const opacity = useRef(new Animated.Value(0)).current;
  const pulse = useCallback(() => runPulse(opacity), [opacity]);
  return { opacity, pulse };
}

function runPulse(opacity: Animated.Value) {
  void AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
    if (reduced) return;
    startPulse(opacity);
  });
}

function startPulse(opacity: Animated.Value) {
  opacity.stopAnimation();
  Animated.sequence([
    Animated.timing(opacity, timing(1, 120)),
    Animated.timing(opacity, timing(0, 200)),
  ]).start();
}

function timing(value: number, duration: number) {
  return { toValue: value, duration, useNativeDriver: true };
}
