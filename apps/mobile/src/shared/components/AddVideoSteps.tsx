import { Pressable, Text, View } from "react-native";
import { videoPosters } from "../data";
import { addCounter } from "../utils/addFlow";
import { captionPlaceholder } from "../utils/addPickers";
import { captionLimit } from "../utils/videoPost";
import { colors } from "../utils/theme";
import type { AddPosterStepProps, PosterTileProps } from "../types/components/AddFlow";
import type { AddFlow } from "../types/hooks/useAddFlow";
import type { VideoPoster } from "../types";
import { AddTextField } from "./AddTextField";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function AddPosterStep({ value, onChange }: AddPosterStepProps) {
  return (
    <View className="flex-row flex-wrap gap-3">
      {videoPosters.map((poster) => (
        <PosterTile
          key={poster.id}
          poster={poster}
          active={poster.id === value}
          onChange={onChange}
        />
      ))}
    </View>
  );
}

function PosterTile({ poster, active, onChange }: PosterTileProps) {
  return (
    <Pressable {...tileProps(poster, active, onChange)}>
      <SquircleView radius={16} {...tileTone(poster, active)} className="flex-1 gap-2 p-2">
        <SquircleView
          radius={12}
          fill={poster.posterDeep}
          className="flex-1 items-center justify-center"
        >
          <AppIcon name="play.fill" size={22} tintColor={colors.play} />
        </SquircleView>
        <Text className="text-sm font-semibold text-play capitalize">{poster.id}</Text>
      </SquircleView>
    </Pressable>
  );
}

function tileProps(poster: VideoPoster, active: boolean, onChange: (id: string) => void) {
  return {
    accessibilityRole: "radio" as const,
    accessibilityState: { selected: active },
    accessibilityLabel: `Visuel ${poster.id}`,
    onPress: () => onChange(poster.id),
    className: "aspect-[3/4] w-[47%]",
  };
}

function tileTone(poster: VideoPoster, active: boolean) {
  const stroke = active ? colors.accent : poster.poster;
  return { fill: poster.poster, stroke, strokeWidth: 2 };
}

export function AddCaptionStep({ flow }: { flow: AddFlow }) {
  return (
    <AddTextField
      label="Légende"
      value={flow.draft.caption}
      placeholder={captionPlaceholder(flow.kind)}
      onChange={(caption) => flow.patch({ caption })}
      multiline
      counter={addCounter(flow.draft.caption, captionLimit)}
    />
  );
}
