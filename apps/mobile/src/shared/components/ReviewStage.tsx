import { Pressable, ScrollView, Text, useWindowDimensions, View } from "react-native";
import { reviewActionLabel } from "../utils/createPage";
import type { CreateStageProps } from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import { FilteredImage } from "./FilteredImage";
import { FilteredVideo } from "./FilteredVideo";
import { FilterStrip } from "./FilterStrip";
import { RoundButton } from "./RoundButton";
import { SafeStage } from "./SafeStage";

/** What was filmed or photographed, full screen, with the filters to try before going on. */
export function ReviewStage({ flow }: CreateStageProps) {
  return (
    <View className="flex-1 bg-black">
      <ReviewMedia flow={flow} />
      <SafeStage>
        <View className="flex-row px-4 pt-2">
          <RoundButton label="Refaire" icon="chevron.left" onPress={flow.retake} />
        </View>
        <View className="gap-4 pb-2">
          <FilterStrip active={flow.filter} onChoose={flow.chooseFilter} />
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
      </SafeStage>
    </View>
  );
}

function ReviewMedia({ flow }: { flow: CreateFlow }) {
  if (flow.draft.videoUri) {
    return <FilteredVideo uri={flow.draft.videoUri} filter={flow.filter} paused={false} />;
  }
  return <PhotoPager flow={flow} />;
}

function PhotoPager({ flow }: { flow: CreateFlow }) {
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
          <FilteredImage uri={photo} filter={flow.filter} />
        </View>
      ))}
    </ScrollView>
  );
}
