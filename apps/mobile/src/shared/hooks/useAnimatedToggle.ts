import { useState } from "react";
import { LayoutAnimation, Platform, UIManager } from "react-native";

export function useAnimatedToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => {
    enableAndroidAnimation();
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setValue((current) => !current);
  };
  return { value, toggle };
}

function enableAndroidAnimation(): void {
  if (Platform.OS !== "android") return;
  enableExperimentalAnimation();
}

function enableExperimentalAnimation(): void {
  const manager = UIManager as typeof UIManager & {
    setLayoutAnimationEnabledExperimental?: (enabled: boolean) => void;
  };
  manager.setLayoutAnimationEnabledExperimental?.(true);
}
