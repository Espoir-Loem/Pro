import { ScrollView, Text, TextInput, View } from "react-native";
import { addCounter, publisherLine } from "../utils/addFlow";
import { captionPlaceholder } from "../utils/addPickers";
import { postReady } from "../utils/createFlow";
import { captionLimit } from "../utils/videoPost";
import { colors } from "../utils/theme";
import type { CreateStageProps } from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import { FilteredVideo } from "./FilteredVideo";
import { CachedImage } from "./CachedImage";
import { PublishButton } from "./PublishButton";
import { SafeStage } from "./SafeStage";
import { KeyboardSpacer } from "./KeyboardSpacer";
import { StageHeader } from "./StageHeader";

/** Last screen before a video or photos go out, as in TikTok: caption beside the thumbnail. */
export function PostStage({ flow, accountName }: CreateStageProps) {
  return (
    <SafeStage className="bg-surface">
      <StageHeader title="Publier" icon="chevron.left" onBack={flow.backToReview} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-3 p-4"
        keyboardShouldPersistTaps="handled"
      >
        <CaptionRow flow={flow} />
        <Text className="text-right text-xs text-muted">
          {addCounter(flow.draft.caption, captionLimit)}
        </Text>
        <Text className="text-sm text-muted">{publisherLine(accountName)}</Text>
        {flow.notice ? <Text className="text-sm text-warm">{flow.notice}</Text> : null}
      </ScrollView>
      <View className="px-4 pb-2">
        <PublishButton label="Publier" disabled={!postReady(flow)} onPress={flow.publish} />
      </View>
      <KeyboardSpacer />
    </SafeStage>
  );
}

function CaptionRow({ flow }: { flow: CreateFlow }) {
  return (
    <View className="flex-row gap-3">
      <TextInput
        accessibilityLabel="Légende"
        multiline
        value={flow.draft.caption}
        onChangeText={(caption) => flow.patch({ caption })}
        placeholder={captionPlaceholder(flow.mode === "video" ? "video" : "photo")}
        placeholderTextColor={colors.muted}
        textAlignVertical="top"
        className="min-h-36 flex-1 text-base text-ink"
      />
      <PostThumb flow={flow} />
    </View>
  );
}

function PostThumb({ flow }: { flow: CreateFlow }) {
  const first = flow.draft.photos[0];
  return (
    <View className="h-36 w-24 overflow-hidden rounded-xl bg-black">
      {flow.draft.videoUri ? (
        <FilteredVideo uri={flow.draft.videoUri} filter={flow.filter} paused />
      ) : first ? (
        <CachedImage
          source={{ uri: first }}
          className="h-full w-full"
          accessibilityIgnoresInvertColors
        />
      ) : null}
    </View>
  );
}
