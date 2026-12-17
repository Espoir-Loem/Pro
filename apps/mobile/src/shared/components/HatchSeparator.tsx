import { View } from "react-native";
import { hatchOffsets } from "../utils/hatch";

const strokes = hatchOffsets(420, 7);

export function HatchSeparator({ className = "w-[90%] self-center" }: { className?: string }) {
  return (
    <View
      className={`${className} px-5`}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <View className="h-1.5 overflow-hidden border-x border-line bg-canvas">
        {strokes.map((left) => (
          <View
            key={left}
            className="absolute -top-2 h-7 w-px bg-line/70"
            style={{ left, transform: [{ rotate: "40deg" }] }}
          />
        ))}
      </View>
    </View>
  );
}
