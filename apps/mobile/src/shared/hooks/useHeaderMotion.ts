import { useEffect, useRef } from "react";
import { Animated } from "react-native";
import type { CrossFade } from "../types/hooks/useHeaderMotion";

const appearing = 120;
const disappearing = 200;

export function useHeaderMotion(secondary: boolean) {
  const main = useRef(new Animated.Value(secondary ? 0 : 1)).current;
  const back = useRef(new Animated.Value(secondary ? 1 : 0)).current;
  useEffect(() => crossFade({ main, back, secondary }), [main, back, secondary]);
  return { main, back };
}

function crossFade({ main, back, secondary }: CrossFade) {
  const enter = secondary ? back : main;
  const leave = secondary ? main : back;
  Animated.parallel([
    Animated.timing(enter, timing(1, appearing)),
    Animated.timing(leave, timing(0, disappearing)),
  ]).start();
}

function timing(toValue: number, duration: number) {
  return { toValue, duration, useNativeDriver: true };
}
