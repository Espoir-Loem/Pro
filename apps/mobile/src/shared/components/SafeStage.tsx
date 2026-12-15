import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { SafeStageProps } from "../types/components/CreatePage";

/** Full-height page padded by the safe area, its last child pinned to the bottom edge. */
export function SafeStage({ className = "", children }: SafeStageProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className={`flex-1 justify-between ${className}`}
      style={{ paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 8) }}
    >
      {children}
    </View>
  );
}
