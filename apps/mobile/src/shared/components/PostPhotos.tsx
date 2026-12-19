import { FlatList, Image, View } from "react-native";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { photoSource } from "../utils/capture";
import { squircle } from "../utils/squircle";
import { CachedImage } from "./CachedImage";
import type { PhotoRef } from "../types";
import type { PhotosProps } from "../types/components/PostAttachment";

const fallbackHeight = 320;

export function PostPhotos({ photos, height }: PhotosProps) {
  const { size, onLayout } = useLayoutSize();
  const pageHeight = height ?? fallbackHeight;
  return (
    <View
      onLayout={onLayout}
      className={height ? "flex-1 bg-[#111318]" : "overflow-hidden rounded-[12px]"}
      style={height ? undefined : squircle}
    >
      <FlatList
        data={photos}
        keyExtractor={photoKey}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={(info) => (
          <PhotoPage photo={info.item} width={size.width} height={pageHeight} />
        )}
      />
    </View>
  );
}

function PhotoPage({ photo, width, height }: { photo: PhotoRef; width: number; height: number }) {
  const source = photoSource(photo);
  if (typeof source === "number")
    return <Image source={source} style={{ width, height }} accessibilityIgnoresInvertColors />;
  return (
    <CachedImage uri={source.uri} style={{ width, height }} accessibilityIgnoresInvertColors />
  );
}

function photoKey(photo: PhotoRef) {
  return photo;
}
