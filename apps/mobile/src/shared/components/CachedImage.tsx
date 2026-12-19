import { Image, View } from "react-native";
import { useCachedMedia } from "../hooks/useCachedMedia";
import type { CachedImageProps, CachedUriImageProps } from "../types/components/CachedImage";

/** Image gate: bundled assets show directly, URI sources go through the persistent memory. */
export function CachedImage({ source, ...props }: CachedImageProps) {
  if (typeof source === "number") return <Image {...props} source={source} />;
  return <CachedUriImage {...props} uri={source.uri} />;
}

function CachedUriImage({ uri, ...props }: CachedUriImageProps) {
  const source = useCachedMedia(uri);
  if (typeof source !== "string") return <View style={props.style} />;
  return <Image {...props} source={{ uri: source }} />;
}
