import { View } from "react-native";
import { addCounter } from "../utils/addFlow";
import { durationDays, durationLabel, durationLabels, withPollOption } from "../utils/addPickers";
import { togglePhoto } from "../utils/mediaPost";
import { pollOptionFields, pollQuestionLimit } from "../utils/pollPost";
import type { AddFlowStepProps } from "../types/components/AddPostSteps";
import { AddChipField } from "./AddChipField";
import { AddTextField } from "./AddTextField";
import { PhotoPicker } from "./PhotoPicker";

export function AddPhotosStep({ flow }: AddFlowStepProps) {
  return (
    <PhotoPicker
      label="Photos"
      selected={flow.draft.photos}
      numbered
      onPress={(photo) => flow.patch({ photos: togglePhoto(flow.draft.photos, photo) })}
    />
  );
}

export function AddPollQuestionStep({ flow }: AddFlowStepProps) {
  const { poll } = flow.draft;
  return (
    <View className="gap-5">
      <AddTextField
        label="Question"
        value={poll.question}
        placeholder="Quel bois préférez-vous pour une cuisine ?"
        onChange={(question) => flow.patchPoll({ question })}
        counter={addCounter(poll.question, pollQuestionLimit)}
      />
      {pollOptionFields(poll.options).map((field) => (
        <AddTextField
          key={field.key}
          label={field.label}
          value={field.value}
          placeholder="Une réponse courte"
          onChange={(value) =>
            flow.patchPoll({ options: withPollOption(poll.options, field.index, value) })
          }
        />
      ))}
    </View>
  );
}

export function AddPollDurationStep({ flow }: AddFlowStepProps) {
  return (
    <AddChipField
      label="Durée"
      options={durationLabels}
      value={durationLabel(flow.draft.poll.days)}
      onChange={(label) => flow.patchPoll({ days: durationDays(label) ?? flow.draft.poll.days })}
    />
  );
}
