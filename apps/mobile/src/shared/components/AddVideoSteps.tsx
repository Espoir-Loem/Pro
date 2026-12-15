import { Pressable, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { videoPosters } from "../data";
import { addCounter } from "../utils/addFlow";
import { captionLimit } from "../utils/videoPost";
import { colors } from "../utils/theme";
import type { AddPosterStepProps, PosterTileProps } from "../types/components/AddFlow";
import type { AddFlow } from "../types/hooks/useAddFlow";
import type { VideoPoster } from "../types";
import { AddTextField } from "./AddTextField";
import { AppIcon } from "./AppIcon";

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
      <View
        className="flex-1 items-center justify-center rounded-[12px]"
        style={[squircle, { backgroundColor: poster.posterDeep }]}
      >
        <AppIcon name="play.fill" size={22} tintColor={colors.play} />
      </View>
      <Text className="text-sm font-semibold text-play capitalize">{poster.id}</Text>
    </Pressable>
  );
}

function tileProps(poster: VideoPoster, active: boolean, onChange: (id: string) => void) {
  return {
    accessibilityRole: "radio" as const,
    accessibilityState: { selected: active },
    accessibilityLabel: `Visuel ${poster.id}`,
    onPress: () => onChange(poster.id),
    className: `aspect-[3/4] w-[47%] gap-2 rounded-[16px] p-2 ${active ? "border-2 border-accent" : "border-2 border-transparent"}`,
    style: { ...squircle, backgroundColor: poster.poster },
  };
}

export function AddCaptionStep({ flow }: { flow: AddFlow }) {
  return (
    <AddTextField
      label="Légende"
      value={flow.draft.caption}
      placeholder="Ce que montre la vidéo, avec **gras** ou _italique_."
      onChange={(caption) => flow.patch({ caption })}
      multiline
      counter={addCounter(flow.draft.caption, captionLimit)}
    />
  );
}
