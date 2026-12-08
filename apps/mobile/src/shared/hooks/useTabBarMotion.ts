import { useEffect, useRef } from "react";
import { Animated } from "react-native";

const appearing = 120;
const disappearing = 200;

export function useTabBarMotion(visible: boolean): Animated.Value {
  const progress = useRef(new Animated.Value(visible ? 1 : 0)).current;
  useEffect(() => run(progress, visible), [progress, visible]);
  return progress;
}

function run(progress: Animated.Value, visible: boolean) {
  Animated.timing(progress, config(visible)).start();
}

function config(visible: boolean) {
  return {
    toValue: visible ? 1 : 0,
    duration: visible ? appearing : disappearing,
    useNativeDriver: false,
  };
}
