import { Text, View } from "react-native";
import { animalLabels, animalOptions } from "../utils/mascot";
import type { Props } from "../types/components/MascotEditor";
import { Chip } from "./Chip";

export function MascotEditor({ value, onChange }: Props) {
  return (
    <View className="mx-4 mt-4 gap-2 rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[14px] font-extrabold text-ink">Mascotte</Text>
      <Text className="text-[12px] text-muted">
        Choisissez une mascotte à la place d'une photo.
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {animalOptions.map((animal) => (
          <Chip
            key={animal}
            label={animalLabels[animal]}
            active={animal === value}
            onPress={() => onChange(animal)}
          />
        ))}
      </View>
    </View>
  );
}
