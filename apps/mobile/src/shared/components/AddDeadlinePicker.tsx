import { Text, View } from "react-native";
import { deadlineDate, deadlineFromDays, deadlineOptions } from "../utils/jobDeadline";
import type { AddDeadlinePickerProps } from "../types/components/AddFlow";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";

export function AddDeadlinePicker({ value, onChange }: AddDeadlinePickerProps) {
  const today = new Date();
  return (
    <View className="gap-1.5">
      <FieldLabel label="Échéance des candidatures" />
      <View className="flex-row flex-wrap gap-2">
        {deadlineOptions.map((option) => (
          <Chip
            key={option.days}
            label={option.label}
            active={value === deadlineFromDays(option.days, today)}
            onPress={() => onChange(deadlineFromDays(option.days, today))}
          />
        ))}
      </View>
      {value ? (
        <Text className="text-sm font-semibold text-ink">Jusqu'au {deadlineDate(value)}</Text>
      ) : null}
    </View>
  );
}
