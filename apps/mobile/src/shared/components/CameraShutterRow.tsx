import { Pressable, Text, View } from "react-native";
import { placeholderImages } from "../data/placeholderImages";
import { photoNextLabel, shutterLabel } from "../utils/capture";
import { shutterCoreClass } from "../utils/createPage";
import { customSwatch } from "../utils/customFilters";
import { filterSwatch, isFiltered } from "../utils/filters";
import { openGallery } from "../utils/mediaPicker";
import { CachedImage } from "./CachedImage";
import type {
  GalleryStackProps,
  ShutterRowProps,
  StackPhotoProps,
} from "../types/components/CreatePage";

/** Gallery preview on the left, centred shutter ringed with the chosen filter, way to the review on the right. */
export function CameraShutterRow({ flow, kind, capture }: ShutterRowProps) {
  return (
    <View className="flex-row items-center px-4">
      <View className="flex-1 items-start">
        <Gallery flow={flow} kind={kind} />
      </View>
      <Shutter flow={flow} kind={kind} capture={capture} />
      <View className="flex-1 items-end">
        <PhotoNext flow={flow} kind={kind} />
      </View>
    </View>
  );
}

function Shutter({ flow, capture, kind }: ShutterRowProps) {
  const custom = flow.customFilters.find((preset) => preset.id === flow.customFilterId);
  const ringColor = custom
    ? customSwatch(custom.params)
    : isFiltered(flow.filter)
      ? filterSwatch(flow.filter)
      : undefined;
  const ring = ringColor ? { borderColor: ringColor } : undefined;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={shutterLabel(kind, capture.recording)}
      disabled={!capture.allowed}
      onPress={capture.shutter}
      style={ring}
      className="h-20 w-20 items-center justify-center rounded-full border-4 border-play"
    >
      <View className={shutterCoreClass(kind, capture.recording)} />
    </Pressable>
  );
}

function Gallery({ flow, kind }: Omit<ShutterRowProps, "capture">) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Galerie"
      onPress={() => openGallery(flow, kind)}
      className="w-16 items-center gap-1"
    >
      <GalleryStack photos={flow.draft.photos} />
      <Text className="text-xs font-semibold text-play">Galerie</Text>
    </Pressable>
  );
}

const fallbackThumbs = [placeholderImages["workspace-wood"], placeholderImages["laptop-cafe"]];

function GalleryStack({ photos }: GalleryStackProps) {
  const [top, under] = galleryThumbs(photos);
  return (
    <View className="h-11 w-11">
      {under !== undefined ? (
        <StackPhoto source={under} className="left-0 top-1 h-9 w-9 opacity-60" />
      ) : null}
      {top !== undefined ? <StackPhoto source={top} className="right-0 h-10 w-10" /> : null}
    </View>
  );
}

function galleryThumbs(photos: string[]): (string | number)[] {
  return photos.length > 0 ? photos.slice(-2).reverse() : fallbackThumbs;
}

function StackPhoto({ source, className }: StackPhotoProps) {
  return (
    <CachedImage
      source={typeof source === "number" ? source : { uri: source }}
      className={`absolute rounded-lg border-2 border-play ${className}`}
      accessibilityIgnoresInvertColors
    />
  );
}

function PhotoNext({ flow, kind }: Omit<ShutterRowProps, "capture">) {
  const count = flow.draft.photos.length;
  if (kind !== "photo" || count === 0) return null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={flow.review}
      className="min-w-16 items-center rounded-full bg-play px-3 py-2"
    >
      <Text className="text-xs font-bold text-ink">{photoNextLabel(count)}</Text>
    </Pressable>
  );
}
