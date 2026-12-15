import type { ReactNode } from "react";
import { Text, View } from "react-native";
import type { AddStepBodyProps } from "../types/components/AddFlow";
import type { DraftEditor } from "../types/hooks/useCreateFlow";
import type { EditorStepKey } from "../types/utils/createFlow";
import { AddDocumentStep } from "./AddDocumentStep";
import { AddEventCoverStep, AddEventInfoStep, AddEventWhenStep } from "./AddEventSteps";
import { AddDescriptionStep, AddPlaceStep, AddRoleStep } from "./AddOfferSteps";
import { AddPollDurationStep, AddPollQuestionStep } from "./AddPostSteps";

const stepViews: Record<EditorStepKey, (flow: DraftEditor) => ReactNode> = {
  role: (flow) => <AddRoleStep offer={flow.draft.offer} onChange={flow.patchOffer} />,
  place: (flow) => <AddPlaceStep offer={flow.draft.offer} onChange={flow.patchOffer} />,
  description: (flow) => <AddDescriptionStep offer={flow.draft.offer} onChange={flow.patchOffer} />,
  pollQuestion: (flow) => <AddPollQuestionStep flow={flow} />,
  pollDuration: (flow) => <AddPollDurationStep flow={flow} />,
  document: (flow) => <AddDocumentStep flow={flow} />,
  eventInfo: (flow) => <AddEventInfoStep flow={flow} />,
  eventWhen: (flow) => <AddEventWhenStep flow={flow} />,
  eventCover: (flow) => <AddEventCoverStep flow={flow} />,
};

/** One field group of a full-screen editor, under its own heading. */
export function AddStepBody({ step, flow }: AddStepBodyProps) {
  return (
    <View className="gap-4">
      <View className="gap-1">
        <Text className="text-lg font-extrabold text-ink">{step.title}</Text>
        <Text className="text-sm text-muted">{step.hint}</Text>
      </View>
      {stepViews[step.key](flow)}
    </View>
  );
}
