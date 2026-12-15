import { eventTitleLimit } from "../utils/eventPost";
import { addCounter } from "../utils/addFlow";
import type { AddFlowStepProps } from "../types/components/AddPostSteps";
import { AddTextField } from "./AddTextField";
import { PhotoPicker } from "./PhotoPicker";

export function AddEventInfoStep({ flow }: AddFlowStepProps) {
  const { event } = flow.draft;
  return (
    <>
      <AddTextField
        label="Titre"
        value={event.title}
        placeholder="Portes ouvertes de l'atelier"
        onChange={(title) => flow.patchEvent({ title })}
        counter={addCounter(event.title, eventTitleLimit)}
      />
      <AddTextField
        label="Métier"
        value={event.trade}
        placeholder="Menuiserie"
        onChange={(trade) => flow.patchEvent({ trade })}
      />
    </>
  );
}

export function AddEventWhenStep({ flow }: AddFlowStepProps) {
  const { event } = flow.draft;
  return (
    <>
      <AddTextField
        label="Date (JJ/MM/AAAA)"
        value={event.date}
        placeholder="20/12/2026"
        onChange={(date) => flow.patchEvent({ date })}
      />
      <AddTextField
        label="Heure (HH:MM)"
        value={event.time}
        placeholder="18:30"
        onChange={(time) => flow.patchEvent({ time })}
      />
      <AddTextField
        label="Lieu"
        value={event.place}
        placeholder="Brazzaville, atelier Kongo"
        onChange={(place) => flow.patchEvent({ place })}
      />
    </>
  );
}

export function AddEventCoverStep({ flow }: AddFlowStepProps) {
  return (
    <PhotoPicker
      label="Couverture"
      selected={[flow.draft.event.cover]}
      numbered={false}
      onPress={(cover) => flow.patchEvent({ cover })}
    />
  );
}
