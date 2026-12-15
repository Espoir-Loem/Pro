import { Pressable, Text, View } from "react-native";
import { photoNextLabel, shutterLabel } from "../utils/capture";
import { shutterCoreClass } from "../utils/createPage";
import { openGallery } from "../utils/mediaPicker";
import { colors } from "../utils/theme";
import type { ShutterRowProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

/** Gallery of the phone, shutter and, after a photo, the way to the review. */
export function CameraShutterRow({ flow, kind, capture }: ShutterRowProps) {
  return (
    <View className="flex-row items-center justify-between px-8">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Galerie"
        onPress={() => openGallery(flow, kind)}
        className="w-16 items-center gap-1"
      >
        <View className="h-11 w-11 items-center justify-center rounded-xl border-2 border-play">
          <AppIcon name="photo" size={20} tintColor={colors.play} />
        </View>
        <Text className="text-xs font-semibold text-play">Galerie</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={shutterLabel(kind, capture.recording)}
        disabled={!capture.allowed}
        onPress={capture.shutter}
        className="h-20 w-20 items-center justify-center rounded-full border-4 border-play"
      >
        <View className={shutterCoreClass(kind, capture.recording)} />
      </Pressable>
      <PhotoNext flow={flow} kind={kind} />
    </View>
  );
}

function PhotoNext({ flow, kind }: Omit<ShutterRowProps, "capture">) {
  const count = flow.draft.photos.length;
  if (kind !== "photo" || count === 0) return <View className="w-16" />;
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
