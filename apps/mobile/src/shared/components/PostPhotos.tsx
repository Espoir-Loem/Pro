import { FlatList, Image, View } from "react-native";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { photoSource } from "../utils/capture";
import { squircle } from "../utils/squircle";
import type { PhotoRef } from "../types";
import type { PhotosProps } from "../types/components/PostAttachment";

const pageHeight = 320;

/** Photos of a post as a swipeable carousel, one photo per page. */
export function PostPhotos({ photos }: PhotosProps) {
  const { size, onLayout } = useLayoutSize();
  return (
    <View onLayout={onLayout} className="overflow-hidden rounded-[12px]" style={squircle}>
      <FlatList
        data={photos}
        keyExtractor={photoKey}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={(info) => <PhotoPage photo={info.item} width={size.width} />}
      />
    </View>
  );
}

function PhotoPage({ photo, width }: { photo: PhotoRef; width: number }) {
  return (
    <Image
      source={photoSource(photo)}
      style={{ width, height: pageHeight }}
      accessibilityIgnoresInvertColors
    />
  );
}

function photoKey(photo: PhotoRef) {
  return photo;
}
