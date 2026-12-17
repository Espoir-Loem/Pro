import { Pressable, Text, View } from "react-native";
import { useCameraCapture } from "../hooks/useCameraCapture";
import { soundLabel } from "../utils/feedSound";
import type { CameraKind } from "../types/utils/capture";
import type {
  CameraTopRailProps,
  CreateStageProps,
  ShutterRowProps,
} from "../types/components/CreatePage";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import { CameraAccess } from "./CameraAccess";
import { CameraLens } from "./CameraLens";
import { CameraShutterRow } from "./CameraShutterRow";
import { CreateModeBar } from "./CreateModeBar";
import { FilterStrip } from "./FilterStrip";
import { RoundButton } from "./RoundButton";
import { SafeStage } from "./SafeStage";

/** Full-screen camera of the video and photo modes, filters applied live. */
export function CameraStage({ flow }: CreateStageProps) {
  const kind = flow.mode as CameraKind;
  const capture = useCameraCapture({
    kind,
    onVideo: flow.captureVideo,
    onPhoto: flow.capturePhoto,
  });
  return (
    <View className="flex-1 bg-black">
      <Viewfinder flow={flow} kind={kind} capture={capture} />
      <SafeStage>
        <CameraTopRail flow={flow} capture={capture} />
        <CameraControls flow={flow} kind={kind} capture={capture} />
      </SafeStage>
    </View>
  );
}

function CameraControls({ flow, kind, capture }: ShutterRowProps) {
  return (
    <View className="gap-4 pb-2">
      <FilterStrip active={flow.filter} onChoose={flow.chooseFilter} />
      <CameraShutterRow flow={flow} kind={kind} capture={capture} />
      <CreateModeBar
        choices={flow.modes}
        active={flow.mode}
        tone="dark"
        onChoose={flow.chooseMode}
      />
    </View>
  );
}

function CameraTopRail({ flow, capture }: CameraTopRailProps) {
  return (
    <View className="flex-row items-center justify-between px-4 pt-2">
      <RoundButton label="Fermer" icon="xmark" onPress={flow.close} />
      <SoundButton flow={flow} />
      <RoundButton
        label="Changer de caméra"
        icon="arrow.triangle.2.circlepath"
        onPress={capture.flip}
      />
    </View>
  );
}

function SoundButton({ flow }: { flow: CreateFlow }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Choisir un son"
      onPress={flow.openSounds}
      hitSlop={8}
      className="rounded-full border border-play/40 bg-black/40 px-4 py-2"
    >
      <Text className="text-xs font-semibold text-play">{soundLabel(flow.sound)}</Text>
    </Pressable>
  );
}

function Viewfinder({ flow, kind, capture }: ShutterRowProps) {
  if (!capture.allowed) return <CameraAccess onRequest={capture.requestAccess} />;
  return <CameraLens kind={kind} capture={capture} filter={flow.filter} />;
}
