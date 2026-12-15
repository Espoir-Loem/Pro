import { Text, View } from "react-native";
import { animalLabels, animalOptions } from "../utils/mascot";
import type { Props } from "../types/components/MascotEditor";
import { Chip } from "./Chip";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function MascotEditor({ value, onChange }: Props) {
  return (
    <SquircleView
      radius={14}
      fill={colors.surface}
      stroke={colors.line}
      className="mx-4 mt-4 gap-2 p-3"
    >
      <Text className="text-base font-extrabold text-ink">Mascotte</Text>
      <Text className="text-sm text-muted">Choisissez une mascotte à la place d'une photo.</Text>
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
    </SquircleView>
  );
}
