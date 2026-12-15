import { View } from "react-native";
import type { AddChipFieldProps } from "../types/components/AddFlow";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";

export function AddChipField<T extends string>({
  label,
  options,
  value,
  onChange,
}: AddChipFieldProps<T>) {
  return (
    <View className="gap-1.5">
      <FieldLabel label={label} />
      <View className="flex-row flex-wrap gap-2">
        {options.map((option) => (
          <Chip
            key={option}
            label={option}
            active={option === value}
            onPress={() => onChange(option)}
          />
        ))}
      </View>
    </View>
  );
}
