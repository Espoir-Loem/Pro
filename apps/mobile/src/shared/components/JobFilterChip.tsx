import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import type { AddProps, ChipProps } from "../types/components/JobFilterBar";
import { AppIcon } from "./AppIcon";

/** Chosen filter: the cross on the right removes it from the list. */
export function JobFilterChip({ label, onRemove }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Retirer le filtre ${label}`}
      onPress={onRemove}
      className="h-9 flex-row items-center gap-1.5 rounded-full border border-ink pr-1.5 pl-3.5"
    >
      <Text className="text-sm font-semibold text-ink">{label}</Text>
      <View className="h-6 w-6 items-center justify-center rounded-full bg-ink">
        <AppIcon name="xmark" size={12} tintColor={colors.surface} />
      </View>
    </Pressable>
  );
}

/** Opens the filter sheet. */
export function JobFilterAdd({ onPress }: AddProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ajouter des filtres"
      onPress={onPress}
      className="h-9 flex-row items-center gap-1.5 rounded-full border border-line pr-3.5 pl-3"
    >
      <AppIcon name="plus" size={13} tintColor={colors.ink} />
      <Text className="text-sm font-semibold text-ink">Ajouter</Text>
    </Pressable>
  );
}
