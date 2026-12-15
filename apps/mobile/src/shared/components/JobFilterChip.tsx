import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import { jobFilterLook } from "../utils/jobFilters";
import type { AddProps, TagProps } from "../types/components/JobFilterBar";
import { AppIcon } from "./AppIcon";

/** Filter tag: a plus on the left to add it, a cross on the right to remove it. */
export function JobFilterTag({ label, active, onPress }: TagProps) {
  const look = jobFilterLook(label, active);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={look.hint}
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

/** Opens the filter sheet; stays in view while the chosen filters scroll. */
export function JobFilterAdd({ onPress }: AddProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ajouter des filtres"
      onPress={onPress}
      className="h-9 flex-row items-center gap-1.5 rounded-full border border-line bg-canvas pr-3.5 pl-3"
    >
      <AppIcon name="plus" size={13} tintColor={colors.ink} />
      <Text className="text-sm font-semibold text-ink">Ajouter</Text>
    </Pressable>
  );
}
