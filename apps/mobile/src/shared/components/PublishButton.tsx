import { Pressable, Text } from "react-native";

type Props = { label: string; disabled: boolean; onPress?: () => void };

export function PublishButton({ label, disabled, onPress }: Props) {
  return (
    <Pressable {...publishPressProps(disabled, onPress)}>
      <Text className="text-[14px] font-bold text-surface">{label}</Text>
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
  };
}
