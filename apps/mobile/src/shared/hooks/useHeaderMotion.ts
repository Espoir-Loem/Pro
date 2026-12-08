import { useEffect, useRef } from "react";
import { Animated } from "react-native";

const duration = 200;

export function useHeaderMotion(secondary: boolean): Animated.Value {
  const progress = useRef(new Animated.Value(secondary ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(progress, timing(secondary ? 1 : 0)).start();
  }, [progress, secondary]);
  return progress;
}

function timing(target: number) {
  return { toValue: target, duration, useNativeDriver: true };
}
