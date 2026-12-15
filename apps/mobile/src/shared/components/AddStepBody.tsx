import { Text, View } from "react-native";
import { addCounter } from "../utils/addFlow";
import { textPostLimit } from "../utils/textPost";
import type { AddStepBodyProps } from "../types/components/AddFlow";
import type { AddFlow } from "../types/hooks/useAddFlow";
import { AddDocumentStep } from "./AddDocumentStep";
import { AddEventCoverStep, AddEventInfoStep, AddEventWhenStep } from "./AddEventSteps";
import { AddDescriptionStep, AddPlaceStep, AddRoleStep } from "./AddOfferSteps";
import { AddPhotosStep, AddPollDurationStep, AddPollQuestionStep } from "./AddPostSteps";
import { AddTextField } from "./AddTextField";
import { AddCaptionStep, AddPosterStep } from "./AddVideoSteps";

const stepViews = {
  visual: (flow: AddFlow) => (
    <AddPosterStep value={flow.draft.posterId} onChange={(posterId) => flow.patch({ posterId })} />
  ),
  caption: (flow: AddFlow) => <AddCaptionStep flow={flow} />,
  body: (flow: AddFlow) => <AddBodyStep flow={flow} />,
  role: (flow: AddFlow) => <AddRoleStep offer={flow.draft.offer} onChange={flow.patchOffer} />,
  place: (flow: AddFlow) => <AddPlaceStep offer={flow.draft.offer} onChange={flow.patchOffer} />,
  description: (flow: AddFlow) => (
    <AddDescriptionStep offer={flow.draft.offer} onChange={flow.patchOffer} />
  ),
  photos: (flow: AddFlow) => <AddPhotosStep flow={flow} />,
  pollQuestion: (flow: AddFlow) => <AddPollQuestionStep flow={flow} />,
  pollDuration: (flow: AddFlow) => <AddPollDurationStep flow={flow} />,
  document: (flow: AddFlow) => <AddDocumentStep flow={flow} />,
  eventInfo: (flow: AddFlow) => <AddEventInfoStep flow={flow} />,
  eventWhen: (flow: AddFlow) => <AddEventWhenStep flow={flow} />,
  eventCover: (flow: AddFlow) => <AddEventCoverStep flow={flow} />,
} as const;

export function AddStepBody({ step, flow }: AddStepBodyProps) {
  return (
    <View className="gap-5">
      <View className="gap-1">
        <Text className="text-2xl font-extrabold text-ink">{step.title}</Text>
        <Text className="text-base text-muted">{step.hint}</Text>
      </View>
      {stepViews[step.key](flow)}
    </View>
  );
}

function AddBodyStep({ flow }: { flow: AddFlow }) {
  return (
    <AddTextField
      label="Texte"
      value={flow.draft.body}
      placeholder="Une actualité, un conseil, un chantier terminé."
      onChange={(body) => flow.patch({ body })}
      multiline
      counter={addCounter(flow.draft.body, textPostLimit)}
    />
  );
}
