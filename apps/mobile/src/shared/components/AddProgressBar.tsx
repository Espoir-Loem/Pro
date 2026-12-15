import { View } from "react-native";
import { progressSegments } from "../utils/addFlow";
import type { AddProgress } from "../types/utils/addFlow";

export function AddProgressBar({ progress }: { progress: AddProgress }) {
  return (
    <View
      className="flex-row gap-1.5"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {progressSegments(progress).map((segment) => (
        <View
          key={segment.key}
          className={`h-1 flex-1 rounded-full ${segment.filled ? "bg-accent" : "bg-line"}`}
        />
      ))}
    </View>
  );
}
