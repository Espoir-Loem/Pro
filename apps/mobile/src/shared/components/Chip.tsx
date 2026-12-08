import { Pressable, Text } from "react-native";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function Chip({ label, active = false, onPress }: Props) {
  const frame = active ? "bg-accent border-accent" : "bg-surface border-line";
  const text = active ? "text-surface" : "text-muted";
  return (
    <Pressable {...chipProps(active, onPress, frame)}>
      <Text className={`text-[12px] font-semibold ${text}`}>{label}</Text>
    </Pressable>
  );
}

function chipProps(active: boolean, onPress: (() => void) | undefined, frame: string) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { selected: active },
    onPress,
    className: `rounded-full border px-3 py-[7px] ${frame}`,
  };
}
