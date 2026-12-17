import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import type { VolumeRowProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

const step = 10;

/** One sound level on a ten-step scale, from silent to full. */
export function VolumeRow({ label, value, onChange }: VolumeRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-2">
      <Text className="text-sm font-semibold text-play">{label}</Text>
      <View className="flex-row items-center gap-1">
        <Step
          icon="minus"
          label={`Diminuer ${label}`}
          onPress={() => onChange(Math.max(0, value - step))}
        />
        <Text className="w-10 text-center text-sm text-play">{value}%</Text>
        <Step
          icon="plus"
          label={`Augmenter ${label}`}
          onPress={() => onChange(Math.min(100, value + step))}
        />
      </View>
    </View>
  );
}

function Step({
  icon,
  label,
  onPress,
}: {
  icon: "minus" | "plus";
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="h-11 w-11 items-center justify-center rounded-full border border-play/40"
    >
      <AppIcon name={icon} size={16} tintColor={colors.play} />
    </Pressable>
  );
}
