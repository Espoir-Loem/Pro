import { View } from "react-native";
import { addCounter } from "../utils/addFlow";
import { contracts, jobDescriptionLimit } from "../utils/jobs";
import type { AddPlaceStepProps } from "../types/components/AddFlow";
import { AddDeadlinePicker } from "./AddDeadlinePicker";
import { AddTextField } from "./AddTextField";
import { Chip } from "./Chip";
import { FieldLabel } from "./FieldLabel";

export function AddRoleStep({ offer, onChange }: AddPlaceStepProps) {
  return (
    <>
      <AddTextField
        label="Intitulé du poste"
        value={offer.title}
        placeholder="Menuisier agenceur"
        onChange={(title) => onChange({ title })}
      />
      <AddTextField
        label="Métier"
        value={offer.trade}
        placeholder="Menuiserie"
        onChange={(trade) => onChange({ trade })}
      />
      <AddTextField
        label="Salaire mensuel en FCFA"
        value={offer.salary}
        placeholder="250000, ou vide si à négocier"
        onChange={(salary) => onChange({ salary })}
        numeric
      />
    </>
  );
}

export function AddPlaceStep({ offer, onChange }: AddPlaceStepProps) {
  return (
    <>
      <AddTextField
        label="Ville"
        value={offer.city}
        placeholder="Brazzaville"
        onChange={(city) => onChange({ city })}
      />
      <View className="gap-1.5">
        <FieldLabel label="Contrat" />
        <View className="flex-row flex-wrap gap-2">
          {contracts.map((contract) => (
            <Chip
              key={contract}
              label={contract}
              active={contract === offer.contract}
              onPress={() => onChange({ contract })}
            />
          ))}
        </View>
      </View>
      <AddDeadlinePicker value={offer.deadline} onChange={(deadline) => onChange({ deadline })} />
    </>
  );
}

export function AddDescriptionStep({ offer, onChange }: AddPlaceStepProps) {
  return (
    <AddTextField
      label="Description"
      value={offer.description}
      placeholder="Les tâches, les horaires, la rémunération."
      onChange={(description) => onChange({ description })}
      multiline
      counter={addCounter(offer.description, jobDescriptionLimit)}
    />
  );
}
