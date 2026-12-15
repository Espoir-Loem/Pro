import { View } from "react-native";
import { useCameraCapture } from "../hooks/useCameraCapture";
import { useToggle } from "../hooks/useToggle";
import type { CameraKind } from "../types/utils/capture";
import type {
  CameraTopRailProps,
  CreateStageProps,
  ShutterRowProps,
} from "../types/components/CreatePage";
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
  const filters = useToggle(false);
  const capture = useCameraCapture({
    kind,
    onVideo: flow.captureVideo,
    onPhoto: flow.capturePhoto,
  });
  return (
    <View className="flex-1 bg-black">
      <Viewfinder flow={flow} kind={kind} capture={capture} />
      <SafeStage>
        <CameraTopRail flow={flow} capture={capture} onFilters={filters.toggle} />
        <View className="gap-4 pb-2">
          {filters.value ? <FilterStrip active={flow.filter} onChoose={flow.chooseFilter} /> : null}
          <CameraShutterRow flow={flow} kind={kind} capture={capture} />
          <CreateModeBar
            choices={flow.modes}
            active={flow.mode}
            tone="dark"
            onChoose={flow.chooseMode}
          />
        </View>
      </SafeStage>
    </View>
  );
}

function CameraTopRail({ flow, capture, onFilters }: CameraTopRailProps) {
  return (
    <View className="flex-row items-start justify-between px-4 pt-2">
      <RoundButton label="Fermer" icon="xmark" onPress={flow.close} />
      <View className="gap-3">
        <RoundButton
          label="Changer de caméra"
          icon="arrow.triangle.2.circlepath"
          onPress={capture.flip}
        />
        <RoundButton label="Filtres" icon="camera.filters" onPress={onFilters} />
      </View>
    </View>
  );
}

function Viewfinder({ flow, kind, capture }: ShutterRowProps) {
  if (!capture.allowed) return <CameraAccess onRequest={capture.requestAccess} />;
  return <CameraLens kind={kind} capture={capture} filter={flow.filter} />;
}
