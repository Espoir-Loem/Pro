import { Pressable, Text, View } from "react-native";
import { attachmentSummary } from "../utils/createChoices";
import { attachmentEditor } from "../utils/createFlow";
import { colors } from "../utils/theme";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { AttachmentCardProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";
import { CachedImage } from "./CachedImage";

/** Element joined to the text: its summary, a way to edit it and a way to remove it. */
export function ComposerAttachmentCard({ flow, kind }: AttachmentCardProps) {
  return (
    <View className="gap-3 rounded-2xl border border-line p-3">
      <AttachmentHead flow={flow} kind={kind} />
      {kind === "photo" ? <PhotoRow photos={flow.draft.photos} /> : null}
    </View>
  );
}

function PhotoRow({ photos }: { photos: CreateFlow["draft"]["photos"] }) {
  return (
    <View className="flex-row gap-2">
      {photos.map((photo) => (
        <CachedImage
          key={photo}
          source={{ uri: photo }}
          className="h-20 w-20 rounded-lg"
          accessibilityIgnoresInvertColors
        />
      ))}
    </View>
  );
}

function AttachmentHead({ flow, kind }: AttachmentCardProps) {
  const summary = attachmentSummary(kind, flow.draft);
  const editor = attachmentEditor(kind);
  return (
    <View className="flex-row items-start gap-3">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Modifier : ${summary.title}`}
        disabled={editor === null}
        onPress={() => editor && flow.openEditor(editor)}
        className="flex-1 gap-1"
      >
        <Text className="text-base font-bold text-ink">{summary.title}</Text>
        {summary.detail ? <Text className="text-sm text-muted">{summary.detail}</Text> : null}
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retirer"
        onPress={flow.detach}
        hitSlop={8}
        className="h-8 w-8 items-center justify-center rounded-full bg-line"
      >
        <AppIcon name="xmark" size={14} tintColor={colors.ink} />
      </Pressable>
    </View>
  );
}
