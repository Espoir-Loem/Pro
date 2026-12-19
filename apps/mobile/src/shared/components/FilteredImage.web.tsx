import { CachedImage } from "./CachedImage";
import { filterCss } from "../utils/filters";
import type { FilteredImageProps } from "../types/components/CreatePage";

/** Photo in the browser with the filter being tried, given as a CSS filter. */
export function FilteredImage({ uri, filter, spec }: FilteredImageProps) {
  return (
    <CachedImage
      source={typeof uri === "number" ? uri : { uri }}
      resizeMode="cover"
      className="flex-1"
      style={{ filter: spec ? spec.css : filterCss(filter) }}
      accessibilityIgnoresInvertColors
    />
  );
}
