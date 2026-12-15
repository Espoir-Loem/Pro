import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";
import { composeReady } from "../utils/createFlow";
import { composerPick } from "../utils/mediaPicker";
import { colors } from "../utils/theme";
import type { CreateStageProps } from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import { Avatar } from "./Avatar";
import { ComposerAttachmentCard } from "./ComposerAttachmentCard";
import { ComposerToolbar } from "./ComposerToolbar";
import { CreateModeBar } from "./CreateModeBar";
import { SafeStage } from "./SafeStage";
import { StageHeader } from "./StageHeader";

const fill = { flex: 1 };

/** Full-screen text composer, as in LinkedIn: author, free text, elements joined below. */
export function ComposeStage({ flow, accountName }: CreateStageProps) {
  const publish = { label: "Publier", enabled: composeReady(flow), onPress: flow.publish };
  return (
    <SafeStage className="bg-surface">
      <StageHeader title="" icon="xmark" onBack={flow.close} action={publish} />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={fill}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-4 p-4"
          keyboardShouldPersistTaps="handled"
        >
          <AuthorRow accountName={accountName} />
          <ComposerInput flow={flow} />
          {flow.attachment ? <ComposerAttachmentCard flow={flow} kind={flow.attachment} /> : null}
          {flow.notice ? <Text className="text-sm text-warm">{flow.notice}</Text> : null}
        </ScrollView>
        <ComposerToolbar tools={flow.tools} onPick={(tool) => composerPick(flow, tool)} />
        <CreateModeBar
          choices={flow.modes}
          active={flow.mode}
          tone="light"
          onChoose={flow.chooseMode}
        />
      </KeyboardAvoidingView>
    </SafeStage>
  );
}

function AuthorRow({ accountName }: { accountName: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <Avatar seed={accountName} size={44} />
      <View>
        <Text className="text-base font-bold text-ink">{accountName}</Text>
        <Text className="text-sm text-muted">Visible par tout le monde</Text>
      </View>
    </View>
  );
}

function ComposerInput({ flow }: { flow: CreateFlow }) {
  return (
    <TextInput
      accessibilityLabel="Texte de la publication"
      autoFocus
      multiline
      value={flow.draft.body}
      onChangeText={(body) => flow.patch({ body })}
      placeholder="De quoi souhaitez-vous parler ?"
      placeholderTextColor={colors.muted}
      textAlignVertical="top"
      className="min-h-40 text-lg text-ink"
    />
  );
}
