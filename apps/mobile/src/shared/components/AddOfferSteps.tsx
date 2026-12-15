import { addCounter } from "../utils/addFlow";
import { contracts, jobDescriptionLimit, schedules, workplaces } from "../utils/jobs";
import type { AddPlaceStepProps } from "../types/components/AddFlow";
import { AddChipField } from "./AddChipField";
import { AddDeadlinePicker } from "./AddDeadlinePicker";
import { AddSalaryFields } from "./AddSalaryFields";
import { AddTextField } from "./AddTextField";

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
      <AddSalaryFields offer={offer} onChange={onChange} />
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
      <AddWorkTerms offer={offer} onChange={onChange} />
      <AddDeadlinePicker value={offer.deadline} onChange={(deadline) => onChange({ deadline })} />
    </>
  );
}

function AddWorkTerms({ offer, onChange }: AddPlaceStepProps) {
  return (
    <>
      <AddChipField
        label="Contrat"
        options={contracts}
        value={offer.contract}
        onChange={(contract) => onChange({ contract })}
      />
      <AddChipField
        label="Temps de travail"
        options={schedules}
        value={offer.schedule}
        onChange={(schedule) => onChange({ schedule })}
      />
      <AddChipField
        label="Lieu de travail"
        options={workplaces}
        value={offer.workplace}
        onChange={(workplace) => onChange({ workplace })}
      />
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
