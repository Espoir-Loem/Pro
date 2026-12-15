import { Image, View } from "react-native";
import { placeholderImages } from "../data/placeholderImages";
import { photoTileClass } from "../utils/postAttachment";
import { squircle } from "../utils/squircle";
import type { PhotosProps } from "../types/components/PostAttachment";

export function PostPhotos({ photos }: PhotosProps) {
  const tile = photoTileClass(photos.length);
  return (
    <View className="flex-row flex-wrap justify-between gap-y-1.5">
      {photos.map((photo) => (
        <View key={photo} className={`${tile} overflow-hidden rounded-[12px]`} style={squircle}>
          <Image
            source={placeholderImages[photo]}
            className="h-full w-full"
            accessibilityIgnoresInvertColors
          />
        </View>
      ))}
    </View>
  );
}
