import { Pressable, Text } from "react-native";
import type { Props } from "../types/components/PublishButton";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function PublishButton({ label, disabled, onPress }: Props) {
  return (
    <Pressable {...publishPressProps(disabled, onPress)}>
      <SquircleView radius={14} fill={colors.accent} className="items-center py-4">
        <Text className="text-base font-bold text-surface">{label}</Text>
      </SquircleView>
    </Pressable>
  );
}

function publishPressProps(disabled: boolean, onPress?: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: disabled ? "opacity-40" : "",
  };
}
