import { Pressable, Text, View } from "react-native";
import { useFilterEditor } from "../hooks/useFilterEditor";
import { activeFilterSpec } from "../utils/createFlow";
import { specFromParams } from "../utils/customFilters";
import { reviewActionLabel } from "../utils/createPage";
import { soundPickLabel } from "../utils/feedSound";
import { colors } from "../utils/theme";
import { AppIcon } from "./AppIcon";
import type {
  CreateStageProps,
  ReviewMediaProps,
} from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { FilterEditorControls } from "../types/hooks/useFilterEditor";
import { FilteredVideo } from "./FilteredVideo";
import { FilterStrip } from "./FilterStrip";
import { SafeStage } from "./SafeStage";

/** What was filmed or photographed, full screen, with the sound mix and the filters to try before going on. */
export function ReviewStage({ flow }: CreateStageProps) {
  const filmed = flow.draft.videoUri !== "";
  const editor = useFilterEditor(flow);
  const spec = editor.preview ? specFromParams(editor.preview) : activeFilterSpec(flow);
  return (
    <View className="flex-1 bg-black">
      <ReviewMedia flow={flow} spec={spec} />
      <SafeStage>
        <ReviewTop flow={flow} filmed={filmed} />
        <ReviewActions flow={flow} editor={editor} />
      </SafeStage>
      {/* ReviewEditor removed : zero controller, no re-edition écran */}
    </View>
  );
}

function ReviewTop({ flow, filmed }: { flow: CreateFlow; filmed: boolean }) {
  return (
    <View className="flex-row items-center justify-between px-4 pt-2">
      <RoundButton label="Refaire" icon="chevron.left" onPress={flow.retake} />
      {filmed ? <SoundPick flow={flow} /> : null}
    </View>
  );
}

function ReviewActions({ flow, editor }: { flow: CreateFlow; editor: FilterEditorControls }) {
  return (
    <View className="gap-3 pb-2">
      <FilterStrip flow={flow} onCreate={editor.openCreate} onEdit={editor.openEdit} />
      {flow.notice ? (
        <Text className="px-4 text-center text-sm text-play">{flow.notice}</Text>
      ) : null}
      <ReviewNext flow={flow} />
    </View>
  );
}

function ReviewMedia({ flow, spec }: Pick<ReviewMediaProps, "flow" | "spec">) {
  if (flow.draft.videoUri) {
    return (
      <FilteredVideo
        uri={flow.draft.videoUri}
        filter={flow.filter}
        spec={spec}
        paused={false}
      />
    );
  }
  return null;
}

function RoundButton({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      className="h-11 w-11 items-center justify-center rounded-full bg-black/40"
    >
      <AppIcon name={icon} size={20} tintColor={colors.play} />
    </Pressable>
  );
}

function SoundPick({ flow }: { flow: CreateFlow }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Choisir un son"
      onPress={flow.openSounds}
      hitSlop={8}
      className="rounded-full border border-play/40 px-4 py-2"
    >
      <Text className="text-xs font-semibold text-play">{soundPickLabel(flow.sound)}</Text>
    </Pressable>
  );
}

function ReviewNext({ flow }: { flow: CreateFlow }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: flow.busy }}
      disabled={flow.busy}
      onPress={flow.toPost}
      className="mx-4 h-12 items-center justify-center rounded-full bg-play"
    >
      <Text className="text-base font-bold text-ink">{reviewActionLabel(flow.busy)}</Text>
    </Pressable>
  );
}