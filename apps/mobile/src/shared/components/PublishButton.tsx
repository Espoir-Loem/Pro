import { Pressable, Text } from "react-native";
import { squircle } from "../utils/squircle";
import type { Props } from "../types/components/PublishButton";

export function PublishButton({ label, disabled, onPress }: Props) {
  return (
    <Pressable {...publishPressProps(disabled, onPress)}>
      <Text className="text-base font-bold text-surface">{label}</Text>
    </Pressable>
  );
}

function publishPressProps(disabled: boolean, onPress?: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: `items-center rounded-[14px] bg-accent py-4 ${disabled ? "opacity-40" : ""}`,
    style: squircle,
  };
}
