import { KeyboardAvoidingView, Pressable, ScrollView, Text, View } from "react-native";
import { addActionLabel, addProgress, addStepAt, recapItems, stepReady } from "../utils/addFlow";
import { colors } from "../utils/theme";
import type { AddWizardProps, AddWizardTopProps } from "../types/components/AddFlow";
import { AddProgressBar } from "./AddProgressBar";
import { AddRecap } from "./AddRecap";
import { AddStepBody } from "./AddStepBody";
import { AppIcon } from "./AppIcon";
import { PublishButton } from "./PublishButton";

export function AddWizard({ flow, accountName }: AddWizardProps) {
  return (
    <KeyboardAvoidingView className="flex-1" behavior="padding">
      <AddWizardTop progress={addProgress(flow.kind, flow.index)} onBack={flow.back} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-5 pt-5 pb-8"
        keyboardShouldPersistTaps="handled"
      >
        <AddWizardContent flow={flow} accountName={accountName} />
      </ScrollView>
      <AddWizardFooter flow={flow} />
    </KeyboardAvoidingView>
  );
}

function AddWizardTop({ progress, onBack }: AddWizardTopProps) {
  return (
    <View className="gap-3">
      <View className="flex-row items-center gap-2">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Étape précédente"
          onPress={onBack}
          hitSlop={12}
          className="h-11 w-11 items-center justify-center"
        >
          <AppIcon name="chevron.left" size={20} tintColor={colors.accentInk} />
        </Pressable>
        <Text className="text-base font-semibold text-muted">{progress.label}</Text>
      </View>
      <AddProgressBar progress={progress} />
    </View>
  );
}

function AddWizardContent({ flow, accountName }: AddWizardProps) {
  const step = addStepAt(flow.kind, flow.index);
  if (step) return <AddStepBody step={step} flow={flow} />;
  return (
    <AddRecap
      items={recapItems(flow.kind, flow.draft)}
      accountName={accountName}
      onEdit={flow.goTo}
    />
  );
}

function AddWizardFooter({ flow }: Omit<AddWizardProps, "accountName">) {
  return (
    <View className="gap-2 border-t border-line pt-3">
      {flow.notice ? (
        <Text className="text-base font-semibold text-warm">{flow.notice}</Text>
      ) : null}
      <PublishButton {...footerProps(flow)} />
    </View>
  );
}

function footerProps(flow: AddWizardProps["flow"]) {
  const recap = addStepAt(flow.kind, flow.index) === null;
  return {
    label: addActionLabel(flow.kind, flow.index),
    disabled: !stepReady(flow.kind, flow.index, flow.draft),
    onPress: recap ? flow.publish : flow.next,
  };
}
