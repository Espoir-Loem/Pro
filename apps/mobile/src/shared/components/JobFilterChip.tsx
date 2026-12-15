import { Pressable, Text, View } from "react-native";
import { jobFilterLook } from "../utils/jobFilters";
import type { ChipProps } from "../types/components/JobFilterBar";
import { AppIcon } from "./AppIcon";

export function JobFilterChip({ label, active, onPress }: ChipProps) {
  const look = jobFilterLook(label, active);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={look.hint}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      className={`h-9 items-center gap-1.5 rounded-full border ${look.frame}`}
    >
      <View className={look.badge}>
        <AppIcon name={look.icon} size={12} tintColor={look.tint} />
      </View>
      <Text className="text-sm font-semibold text-ink">{label}</Text>
    </Pressable>
  );
}
