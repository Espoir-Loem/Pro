import Animated from "react-native-reanimated";
import { Pressable, Text } from "react-native";
import type { Props } from "../types/components/PublishButton";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";
import { usePressFeedback } from "../hooks/usePressFeedback";

export function PublishButton({ label, disabled, onPress }: Props) {
  const { onPressIn, onPressOut, style } = usePressFeedback();
  return (
    <Pressable
      {...publishPressProps(disabled, onPress)}
      onPressIn={disabled ? undefined : onPressIn}
      onPressOut={disabled ? undefined : onPressOut}
    >
      <Animated.View style={[style, disabled ? { opacity: 0.4 } : {}]}>
        <SquircleView radius={14} fill={colors.accent} className="items-center py-4">
          <Text className="text-base font-bold text-surface">{label}</Text>
        </SquircleView>
      </Animated.View>
    </Pressable>
  );
}

function publishPressProps(disabled: boolean, onPress?: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    hitSlop: 12,
    className: disabled ? "opacity-40" : "hover:opacity-90 active:scale-95",
  };
}
