import { View } from "react-native";
import type { AddPlaceStepProps } from "../types/components/AddFlow";
import { AddTextField } from "./AddTextField";

export function AddSalaryFields({ offer, onChange }: AddPlaceStepProps) {
  return (
    <View className="flex-row gap-3">
      <View className="flex-1">
        <AddTextField
          label="Salaire min. (FCFA / mois)"
          value={offer.salaryMin}
          placeholder="200000"
          onChange={(salaryMin) => onChange({ salaryMin })}
          numeric
        />
      </View>
      <View className="flex-1">
        <AddTextField
          label="Salaire max. (FCFA / mois)"
          value={offer.salaryMax}
          placeholder="300000"
          onChange={(salaryMax) => onChange({ salaryMax })}
          numeric
        />
      </View>
    </View>
  );
}
