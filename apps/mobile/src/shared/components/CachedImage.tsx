import { Image, View } from "react-native";
import { useCachedMedia } from "../hooks/useCachedMedia";
import type { CachedImageProps } from "../types/components/CachedImage";

/** Image whose remote source is stored in the persistent memory before it is shown. */
export function CachedImage({ uri, ...props }: CachedImageProps) {
  const source = useCachedMedia(uri);
  if (typeof source !== "string") return <View style={props.style} />;
  return <Image {...props} source={{ uri: source }} />;
}
