import { useState } from "react";
import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { useFilterEditor } from "../hooks/useFilterEditor";
import { useReviewMix } from "../hooks/useReviewMix";
import { activeFilterSpec } from "../utils/createFlow";
import { specFromParams } from "../utils/customFilters";
import { reviewActionLabel } from "../utils/createPage";
import { soundPickLabel } from "../utils/feedSound";
import type {
  CreateStageProps,
  ReviewActionsProps,
  ReviewMediaProps,
  SoundMixProps,
} from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { FilterEditorControls } from "../types/hooks/useFilterEditor";
import { FilteredImage } from "./FilteredImage";
import { FilteredVideo } from "./FilteredVideo";
import { FilterEditor } from "./FilterEditor";
import { FilterStrip } from "./FilterStrip";
import { RoundButton } from "./RoundButton";
import { SafeStage } from "./SafeStage";
import { TrimBar } from "./TrimBar";
import { VolumeRow } from "./VolumeRow";

/** What was filmed or photographed, full screen, with the sound mix and the filters to try before going on. */
export function ReviewStage({ flow }: CreateStageProps) {
  const filmed = flow.draft.videoUri !== "";
  const editor = useFilterEditor(flow);
  const mix = useReviewMix(filmed ? flow.sound : null);
  const [duration, setDuration] = useState(0);
  const spec = editor.preview ? specFromParams(editor.preview) : activeFilterSpec(flow);
  return (
    <View className="flex-1 bg-black">
      <ReviewMedia flow={flow} spec={spec} volume={mix.video / 100} onDuration={setDuration} />
      <SafeStage>
        <ReviewTop flow={flow} filmed={filmed} />
        <ReviewActions flow={flow} editor={editor} mix={mix} duration={duration} />
      </SafeStage>
      <ReviewEditor editor={editor} />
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

function ReviewActions({ flow, editor, mix, duration }: ReviewActionsProps) {
  const filmed = flow.draft.videoUri !== "";
  return (
    <View className="gap-3 pb-2">
      {filmed ? (
        <SoundMix
          trim={flow.draft.videoTrim}
          duration={duration}
          mix={mix}
          onTrim={(videoTrim) => flow.patch({ videoTrim })}
        />
      ) : null}
      <FilterStrip flow={flow} onCreate={editor.openCreate} onEdit={editor.openEdit} />
      {flow.notice ? (
        <Text className="px-4 text-center text-sm text-play">{flow.notice}</Text>
      ) : null}
      <ReviewNext flow={flow} />
    </View>
  );
}

function SoundMix({ trim, duration, mix, onTrim }: SoundMixProps) {
  return (
    <View className="gap-1 px-4">
      <VolumeRow label="Son d'origine" value={mix.video} onChange={mix.setVideo} />
      <VolumeRow label="Son choisi" value={mix.chosen} onChange={mix.setChosen} />
      {duration > 0 ? <TrimBar duration={duration} trim={trim} onChange={onTrim} /> : null}
    </View>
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

function ReviewEditor({ editor }: { editor: FilterEditorControls }) {
  if (!editor.open) return null;
  return (
    <FilterEditor
      initial={editor.editing}
      onPreview={editor.setPreview}
      onSave={editor.save}
      onDelete={editor.remove}
      onClose={editor.close}
    />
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

function ReviewMedia({ flow, spec, volume, onDuration }: ReviewMediaProps) {
  if (flow.draft.videoUri) {
    return (
      <FilteredVideo
        uri={flow.draft.videoUri}
        filter={flow.filter}
        spec={spec}
        trim={flow.draft.videoTrim}
        volume={volume}
        onDuration={onDuration}
        paused={false}
      />
    );
  }
  return <PhotoPager flow={flow} spec={spec} />;
}

function PhotoPager({ flow, spec }: Pick<ReviewMediaProps, "flow" | "spec">) {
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
