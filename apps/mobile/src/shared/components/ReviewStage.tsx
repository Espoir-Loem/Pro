import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { useFilterEditor } from "../hooks/useFilterEditor";
import { useSoundPreview } from "../hooks/useSoundPreview";
import { activeFilterSpec } from "../utils/createFlow";
import { specFromParams } from "../utils/customFilters";
import { reviewActionLabel } from "../utils/createPage";
import { soundPickLabel } from "../utils/feedSound";
import type { CreateStageProps } from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { CustomFilter } from "../types/utils/customFilters";
import type { FilterSpec } from "../types/utils/filters";
import { FilteredImage } from "./FilteredImage";
import { FilteredVideo } from "./FilteredVideo";
import { FilterEditor } from "./FilterEditor";
import { FilterStrip } from "./FilterStrip";
import { RoundButton } from "./RoundButton";
import { SafeStage } from "./SafeStage";

/** What was filmed or photographed, full screen, with the filters to try before going on. */
export function ReviewStage({ flow }: CreateStageProps) {
  const filmed = flow.draft.videoUri !== "";
  const editor = useFilterEditor(flow);
  useSoundPreview(filmed ? flow.sound : null);
  const spec = editor.preview ? specFromParams(editor.preview) : activeFilterSpec(flow);
  return (
    <View className="flex-1 bg-black">
      <ReviewMedia flow={flow} spec={spec} />
      <SafeStage>
        <View className="flex-row items-center justify-between px-4 pt-2">
          <RoundButton label="Refaire" icon="chevron.left" onPress={flow.retake} />
          {filmed ? <SoundPick flow={flow} /> : null}
        </View>
        <ReviewActions flow={flow} onCreate={editor.openCreate} onEdit={editor.openEdit} />
      </SafeStage>
      {editor.open ? (
        <FilterEditor
          initial={editor.editing}
          onPreview={editor.setPreview}
          onSave={editor.save}
          onDelete={editor.remove}
          onClose={editor.close}
        />
      ) : null}
    </View>
  );
}

function ReviewActions({
  flow,
  onCreate,
  onEdit,
}: {
  flow: CreateFlow;
  onCreate: () => void;
  onEdit: (preset: CustomFilter) => void;
}) {
  return (
    <View className="gap-4 pb-2">
      <FilterStrip flow={flow} onCreate={onCreate} onEdit={onEdit} />
      {flow.notice ? (
        <Text className="px-4 text-center text-sm text-play">{flow.notice}</Text>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: flow.busy }}
        disabled={flow.busy}
        onPress={flow.toPost}
        className="mx-4 h-12 items-center justify-center rounded-full bg-play"
      >
        <Text className="text-base font-bold text-ink">{reviewActionLabel(flow.busy)}</Text>
      </Pressable>
    </View>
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

function ReviewMedia({ flow, spec }: { flow: CreateFlow; spec: FilterSpec }) {
  if (flow.draft.videoUri) {
    return (
      <FilteredVideo uri={flow.draft.videoUri} filter={flow.filter} spec={spec} paused={false} />
    );
  }
  return <PhotoPager flow={flow} spec={spec} />;
}

function PhotoPager({ flow, spec }: { flow: CreateFlow; spec: FilterSpec }) {
  const { width, height } = useWindowDimensions();
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      className="absolute inset-0"
    >
      {flow.draft.photos.map((photo) => (
        <View key={photo} style={{ width, height }}>
          <FilteredImage uri={photo} filter={flow.filter} spec={spec} />
        </View>
      ))}
    </ScrollView>
  );
}
