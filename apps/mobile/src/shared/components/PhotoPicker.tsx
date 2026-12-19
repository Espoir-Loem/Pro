import { Pressable, Text, View } from "react-native";
import { placeholderImages } from "../data/placeholderImages";
import { photoBadge, photoChoices, photoLabel } from "../utils/addPickers";
import { squircle } from "../utils/squircle";
import type { PhotoPickerProps, PhotoTileProps } from "../types/components/AddPostSteps";
import { FieldLabel } from "./FieldLabel";
import { CachedImage } from "./CachedImage";

/** Grid of sample photos; selected ones are outlined and, when numbered, show their order. */
export function PhotoPicker({ label, selected, onPress, numbered }: PhotoPickerProps) {
  return (
    <View className="gap-1.5">
      <FieldLabel label={label} />
      <View className="flex-row flex-wrap justify-between gap-y-2.5">
        {photoChoices.map((photo) => (
          <PhotoTile
            key={photo}
            photo={photo}
            badge={photoBadge(selected, photo)}
            numbered={numbered}
            onPress={onPress}
          />
        ))}
      </View>
    </View>
  );
}

function PhotoTile({ photo, badge, numbered, onPress }: PhotoTileProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: badge !== "" }}
      accessibilityLabel={photoLabel(photo)}
      onPress={() => onPress(photo)}
      className={`aspect-square w-[31.5%] overflow-hidden rounded-[14px] border-2 ${badge ? "border-accent" : "border-transparent"}`}
      style={squircle}
    >
      <CachedImage
        source={placeholderImages[photo]}
        className="h-full w-full"
        accessibilityIgnoresInvertColors
      />
      {numbered && badge ? <TileBadge text={badge} /> : null}
    </Pressable>
  );
}

function TileBadge({ text }: { text: string }) {
  return (
    <View className="absolute top-1.5 right-1.5 h-6 w-6 items-center justify-center rounded-full bg-accent">
      <Text className="text-xs font-bold text-surface">{text}</Text>
    </View>
  );
}
