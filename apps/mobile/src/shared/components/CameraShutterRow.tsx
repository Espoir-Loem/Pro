import { Image, Pressable, Text, View } from "react-native";
import { photoNextLabel, shutterLabel } from "../utils/capture";
import { shutterCoreClass } from "../utils/createPage";
import { filterSwatch, isFiltered } from "../utils/filters";
import { openGallery } from "../utils/mediaPicker";
import { colors } from "../utils/theme";
import type { PhotoRef } from "../types";
import type { ShutterRowProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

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
  const ring = isFiltered(flow.filter) ? { borderColor: filterSwatch(flow.filter) } : undefined;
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

function GalleryStack({ photos }: { photos: PhotoRef[] }) {
  const [top, under] = photos.slice(-2).reverse();
  return (
    <View className="h-11 w-11">
      {under ? <StackPhoto uri={under} className="left-0 top-1 h-9 w-9 opacity-60" /> : null}
      {top ? <StackPhoto uri={top} className="right-0 h-10 w-10" /> : <GalleryIcon />}
    </View>
  );
}

function StackPhoto({ uri, className }: { uri: PhotoRef; className: string }) {
  return (
    <Image
      source={{ uri }}
      className={`absolute rounded-lg border-2 border-play ${className}`}
      accessibilityIgnoresInvertColors
    />
  );
}

function GalleryIcon() {
  return (
    <View className="h-11 w-11 items-center justify-center rounded-xl border-2 border-play">
      <AppIcon name="photo" size={20} tintColor={colors.play} />
    </View>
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
