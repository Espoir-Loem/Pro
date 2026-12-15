import { View } from "react-native";
import { hatchOffsets } from "../utils/hatch";

const strokes = hatchOffsets(420, 9);

export function HatchSeparator() {
  return (
    <View
      className="h-3.5 w-[90%] self-center overflow-hidden border-x border-line"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {strokes.map((left) => (
        <View
          key={left}
          className="absolute -top-2 h-8 w-px bg-line"
          style={{ left, transform: [{ rotate: "35deg" }] }}
        />
      ))}
    </View>
  );
}
