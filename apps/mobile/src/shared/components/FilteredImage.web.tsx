import { Image } from "react-native";
import { filterCss } from "../utils/filters";
import type { FilteredImageProps } from "../types/components/CreatePage";

/** Photo in the browser with the filter being tried, given as a CSS filter. */
export function FilteredImage({ uri, filter }: FilteredImageProps) {
  return (
    <Image
      source={{ uri }}
      resizeMode="cover"
      className="flex-1"
      style={{ filter: filterCss(filter) }}
      accessibilityIgnoresInvertColors
    />
  );
}
