import { useEffect, useRef, useState } from "react";
import { Animated } from "react-native";

const duration = 200;

export function useTabBarMotion(visible: boolean) {
  const progress = useRef(new Animated.Value(visible ? 1 : 0)).current;
  useTarget(progress, visible ? 1 : 0);
  return { progress, shown: useTabBarShown(visible) };
}

function useTarget(progress: Animated.Value, target: number) {
  useEffect(() => {
    Animated.timing(progress, { toValue: target, duration, useNativeDriver: true }).start();
  }, [progress, target]);
}

function useTabBarShown(visible: boolean): boolean {
  const [shown, setShown] = useState(visible);
  useEffect(() => {
    if (visible) return setShown(true);
    const timer = setTimeout(() => setShown(false), duration);
    return () => clearTimeout(timer);
  }, [visible]);
  return shown;
}
