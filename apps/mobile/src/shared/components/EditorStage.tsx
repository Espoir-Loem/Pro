import { ScrollView } from "react-native";
import { editorTitle } from "../utils/createChoices";
import { editorReady, editorSteps } from "../utils/createFlow";
import type { EditorStageProps } from "../types/components/CreatePage";
import { AddStepBody } from "./AddStepBody";
import { KeyboardSpacer } from "./KeyboardSpacer";
import { SafeStage } from "./SafeStage";
import { StageHeader } from "./StageHeader";

/** Poll, document, event or offer edited on one full-screen page, joined to the text when done. */
export function EditorStage({ flow, editor }: EditorStageProps) {
  const done = {
    label: "Terminé",
    enabled: editorReady(editor, flow.draft),
    onPress: () => flow.attach(editor),
  };
  return (
    <SafeStage className="bg-surface">
      <StageHeader
        title={editorTitle(editor)}
        icon="chevron.left"
        onBack={flow.leaveEditor}
        action={done}
      />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 p-4 pb-10"
        keyboardShouldPersistTaps="handled"
      >
        {editorSteps(editor).map((step) => (
          <AddStepBody key={step.key} step={step} flow={flow} />
        ))}
      </ScrollView>
      <KeyboardSpacer />
    </SafeStage>
  );
}
