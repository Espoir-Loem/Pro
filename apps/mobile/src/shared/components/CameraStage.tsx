import { Pressable, Text, View } from "react-native";
import { useCameraCapture } from "../hooks/useCameraCapture";
import { useCameraOptions } from "../hooks/useCameraOptions";
import { useFilterEditor } from "../hooks/useFilterEditor";
import { activeFilterSpec } from "../utils/createFlow";
import { specFromParams } from "../utils/customFilters";
import { soundPickLabel } from "../utils/feedSound";
import type { CameraKind } from "../types/utils/capture";
import type { CameraOptions } from "../types/utils/cameraOptions";
import type { CaptureInput } from "../types/hooks/useCameraCapture";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type { FilterEditorControls } from "../types/hooks/useFilterEditor";
import type {
  CameraLensProps,
  CameraSideRailsProps,
  CameraTopRailProps,
  CreateStageProps,
  MirroredViewfinderProps,
  ShutterRowProps,
} from "../types/components/CreatePage";
import { CameraAccess } from "./CameraAccess";
import { CameraFilterRail } from "./CameraFilterRail";
import { CameraGuides, CountdownBadge } from "./CameraGuides";
import { CameraLens } from "./CameraLens";
import { CameraShutterRow } from "./CameraShutterRow";
import { CameraToolRail } from "./CameraToolRail";
import { CreateModeBar } from "./CreateModeBar";
import { FilterEditor } from "./FilterEditor";
import { RoundButton } from "./RoundButton";
import { SafeStage } from "./SafeStage";

/** Full-screen camera of the video and photo modes, filters applied live. */
export function CameraStage({ flow }: CreateStageProps) {
  const kind = flow.mode as CameraKind;
  const controls = useCameraOptions();
  const editor = useFilterEditor(flow);
  const capture = useCameraCapture(captureInput(flow, kind, controls.options));
  const spec = editor.preview ? specFromParams(editor.preview) : activeFilterSpec(flow);
  return (
    <View className="flex-1 bg-black">
      <MirroredViewfinder
        kind={kind}
        capture={capture}
        spec={spec}
        mirrored={controls.options.mirror}
      />
      <CameraGuides grid={controls.options.grid} ratio={controls.options.ratio} />
      <SafeStage>
        <CameraTopRail flow={flow} capture={capture} />
        <CameraControls flow={flow} kind={kind} capture={capture} />
      </SafeStage>
      <CameraSideRails flow={flow} controls={controls} editor={editor} />
      {capture.countdownLeft > 0 ? <CountdownBadge left={capture.countdownLeft} /> : null}
      <StageEditor editor={editor} />
    </View>
  );
}

function StageEditor({ editor }: { editor: FilterEditorControls }) {
  if (!editor.open) return null;
  return (
    <FilterEditor
      initial={editor.editing}
      onPreview={editor.setPreview}
      onSave={editor.save}
      onDelete={editor.remove}
      onClose={editor.close}
    />
  );
}

function captureInput(flow: CreateFlow, kind: CameraKind, options: CameraOptions): CaptureInput {
  return {
    kind,
    onVideo: flow.captureVideo,
    onPhoto: flow.capturePhoto,
    torch: options.torch,
    countdownSec: options.countdown,
    maxDurationSec: options.maxDurationSec,
  };
}

function MirroredViewfinder({ kind, capture, spec, mirrored }: MirroredViewfinderProps) {
  const flipped = mirrored && capture.facing === "front";
  return (
    <View
      className="absolute inset-0"
      style={flipped ? { transform: [{ scaleX: -1 }] } : undefined}
    >
      <Viewfinder kind={kind} capture={capture} spec={spec} />
    </View>
  );
}

function CameraSideRails({ flow, controls, editor }: CameraSideRailsProps) {
  return (
    <View className="absolute bottom-44 right-2 top-24 w-16">
      <CameraToolRail controls={controls} />
      <View className="mx-2 my-2 h-px bg-white/20" />
      <View className="min-h-0 flex-1">
        <CameraFilterRail flow={flow} onCreate={editor.openCreate} onEdit={editor.openEdit} />
      </View>
    </View>
  );
}

function CameraControls({ flow, kind, capture }: ShutterRowProps) {
  return (
    <View className="gap-4 pb-2">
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
      <Text className="text-xs font-semibold text-play">{soundPickLabel(flow.sound)}</Text>
    </Pressable>
  );
}

function Viewfinder({ kind, capture, spec }: CameraLensProps) {
  if (!capture.allowed) return <CameraAccess onRequest={capture.requestAccess} />;
  return <CameraLens kind={kind} capture={capture} spec={spec} />;
}
