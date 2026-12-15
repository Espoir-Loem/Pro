import { CameraView } from "expo-camera";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useCameraCapture } from "../hooks/useCameraCapture";
import { cameraModeOf } from "../utils/capture";
import { colors } from "../utils/theme";
import type { CameraKind } from "../types/utils/capture";
import type {
  CameraLensProps,
  CreateStageProps,
  RoundButtonProps,
} from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";
import { CameraShutterRow } from "./CameraShutterRow";
import { CreateModeBar } from "./CreateModeBar";
import { SafeStage } from "./SafeStage";

/** Full-screen camera of the video and photo modes. */
export function CameraStage({ page, onClose }: CreateStageProps) {
  const kind = page.kind as CameraKind;
  const capture = useCameraCapture({
    kind,
    onVideo: page.captureVideo,
    onPhoto: page.capturePhoto,
  });
  return (
    <View className="flex-1 bg-black">
      <CameraLens kind={kind} capture={capture} />
      <SafeStage>
        <CameraTop onClose={onClose} onFlip={capture.flip} />
        <View className="gap-4 pb-2">
          <CameraShutterRow page={page} kind={kind} capture={capture} />
          <CreateModeBar
            choices={page.flow.choices}
            active={page.kind}
            tone="dark"
            onChoose={page.chooseMode}
          />
        </View>
      </SafeStage>
    </View>
  );
}

function CameraLens({ kind, capture }: CameraLensProps) {
  if (!capture.allowed) return <CameraAccess onRequest={capture.requestAccess} />;
  return (
    <CameraView
      ref={capture.ref}
      style={StyleSheet.absoluteFill}
      facing={capture.facing}
      mode={cameraModeOf(kind)}
    />
  );
}

function CameraTop({ onClose, onFlip }: { onClose: () => void; onFlip: () => void }) {
  return (
    <View className="flex-row items-center justify-between px-4 pt-2">
      <RoundButton label="Fermer" icon="xmark" onPress={onClose} />
      <RoundButton label="Changer de caméra" icon="arrow.triangle.2.circlepath" onPress={onFlip} />
    </View>
  );
}

function RoundButton({ label, icon, onPress }: RoundButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      className="h-11 w-11 items-center justify-center rounded-full bg-black/40"
    >
      <AppIcon name={icon} size={20} tintColor={colors.play} />
    </Pressable>
  );
}

function CameraAccess({ onRequest }: { onRequest: () => void }) {
  return (
    <View style={StyleSheet.absoluteFill} className="items-center justify-center gap-4 px-10">
      <Text className="text-center text-base text-play/80">
        Autorisez la caméra et le micro pour filmer ou photographier depuis Pro.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRequest}
        className="rounded-full bg-play px-6 py-3"
      >
        <Text className="text-base font-bold text-ink">Autoriser la caméra</Text>
      </Pressable>
    </View>
  );
}
