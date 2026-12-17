import type { useVideo } from "@shopify/react-native-skia";
import type { ReactNode } from "react";
import type { Animated } from "react-native";
import type { SharedValue } from "react-native-reanimated";
import type { CameraCapture } from "../hooks/useCameraCapture";
import type { CreateFlow } from "../hooks/useCreateFlow";
import type { CameraKind } from "../utils/capture";
import type {
  AttachmentEditor,
  ComposerAttachment,
  CreateMode,
  ModeChoice,
  StudioChoice,
  ToolChoice,
} from "../utils/createFlow";
import type { ModeTone } from "../utils/createPage";
import type { FilterEntry, FilterId, FilterSpec } from "../utils/filters";
import type { VideoTrim } from "../utils/videoEdit";
import type {
  CustomFilter,
  CustomFilterParams,
  FilterParamKey,
  FilterParamStep,
} from "../utils/customFilters";
import type { CameraOptionsControls } from "../hooks/useCameraOptions";
import type { FilterEditorControls } from "../hooks/useFilterEditor";
import type { CameraToolChoice, FrameRatio } from "../utils/cameraOptions";
import type { SymbolName } from "./AppIcon";

export type CreateStageProps = { flow: CreateFlow; accountName: string };

export type EditorStageProps = CreateStageProps & { editor: AttachmentEditor };

export type ModeBarProps = {
  choices: ModeChoice[];
  active: CreateMode;
  tone: ModeTone;
  onChoose: (mode: CreateMode) => void;
};

export type ModeLabelProps = {
  choice: ModeChoice;
  active: boolean;
  tone: ModeTone;
  onChoose: (mode: CreateMode) => void;
};

export type ShutterRowProps = { flow: CreateFlow; kind: CameraKind; capture: CameraCapture };

export type CameraLensProps = { kind: CameraKind; capture: CameraCapture; spec: FilterSpec };

export type RoundButtonProps = { label: string; icon: SymbolName; onPress: () => void };

export type SafeStageProps = { className?: string; children: ReactNode };

export type FilterStripProps = {
  flow: CreateFlow;
  onCreate: () => void;
  onEdit: (preset: CustomFilter) => void;
};

export type FilterThumbProps = {
  entry: FilterEntry;
  active: boolean;
  onPress: () => void;
  onLongPress?: (() => void) | undefined;
};

export type SoundRowProps = { title: string; active: boolean; onPress: () => void };

export type FilteredVideoProps = {
  uri: string;
  filter: FilterId | undefined;
  paused: boolean;
  spec?: FilterSpec;
  trim?: VideoTrim | undefined;
  volume?: number | undefined;
  onDuration?: ((seconds: number) => void) | undefined;
};

export type FilteredImageProps = { uri: string | number; filter: FilterId; spec?: FilterSpec };

export type StageAction = { label: string; enabled: boolean; onPress: () => void };

export type StageHeaderProps = {
  title: string;
  icon: SymbolName;
  onBack: () => void;
  action?: StageAction;
};

export type ToolbarProps = { tools: ToolChoice[]; onPick: (tool: ToolChoice) => void };

export type ToolButtonProps = { tool: ToolChoice; onPick: (tool: ToolChoice) => void };

export type StudioCardProps = {
  choice: StudioChoice;
  onPick: (choice: StudioChoice) => void;
};

export type CameraTopRailProps = { flow: CreateFlow; capture: CameraCapture };

export type StageActionProps = { action: StageAction };

export type AttachmentCardProps = { flow: CreateFlow; kind: ComposerAttachment };

export type CameraFilterRailProps = {
  flow: CreateFlow;
  onCreate: () => void;
  onEdit: (preset: CustomFilter) => void;
};

export type CameraToolRailProps = { controls: CameraOptionsControls };

export type CameraToolButtonProps = { choice: CameraToolChoice; onPress: () => void };

export type CameraGuidesProps = { grid: boolean; ratio: FrameRatio };

export type CountdownBadgeProps = { left: number };

export type FilterEditorProps = {
  initial: CustomFilter | null;
  onPreview: (params: CustomFilterParams | null) => void;
  onSave: (preset: CustomFilter) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
};

export type FilterParamRowProps = {
  step: FilterParamStep;
  value: number;
  onChange: (value: number) => void;
};

export type GalleryStackProps = { photos: string[] };
export type StackPhotoProps = { source: string | number; className: string };

export type FilterCreateButtonProps = { onPress: () => void };

export type FilterEditorActionsProps = {
  onClose: () => void;
  onSave: () => void;
  onDelete?: (() => void) | undefined;
};

export type MirroredViewfinderProps = CameraLensProps & { mirrored: boolean };

export type FilterEditorHeaderProps = {
  title: string;
  name: string;
  onName: (value: string) => void;
  onClose: () => void;
};

export type StepButtonProps = { icon: SymbolName; label: string; onPress: () => void };

export type EditorPanelProps = { progress: Animated.Value; reduce: boolean; children: ReactNode };

export type EditorRowsProps = {
  params: CustomFilterParams;
  onChange: (key: FilterParamKey, value: number) => void;
};

export type CameraSideRailsProps = {
  flow: CreateFlow;
  controls: CameraOptionsControls;
  editor: FilterEditorControls;
};

export type TrimBarProps = {
  duration: number;
  trim: VideoTrim;
  onChange: (trim: VideoTrim) => void;
};

export type HandleSide = "start" | "end";

export type VideoSize = { width: number; height: number };

export type VideoSizeSetter = (width: number, height: number) => void;

export type SkiaVideo = ReturnType<typeof useVideo>;

export type TrimmedSkiaProps = {
  video: SkiaVideo;
  trim: VideoTrim | undefined;
  seek: SharedValue<number | null>;
  onDuration?: ((seconds: number) => void) | undefined;
};

export type TrimBarGestureProps = {
  width: number;
  duration: number;
  start: SharedValue<number>;
  end: SharedValue<number>;
};

export type TrimTrackProps = {
  start: SharedValue<number>;
  end: SharedValue<number>;
  duration: number;
};

export type TrimHandleProps = {
  side: HandleSide;
  initial: number;
  width: number;
  duration: number;
  start: SharedValue<number>;
  end: SharedValue<number>;
  onSettled: (start: number, end: number) => void;
};

export type TrimHandleGestureProps = Omit<TrimHandleProps, "initial"> & {
  position: SharedValue<number>;
};

export type VolumeRowProps = { label: string; value: number; onChange: (value: number) => void };

export type ReviewMediaProps = {
  flow: CreateFlow;
  spec: FilterSpec;
  volume: number;
  onDuration: (seconds: number) => void;
};

export type ReviewMix = {
  video: number;
  chosen: number;
  setVideo: (value: number) => void;
  setChosen: (value: number) => void;
};

export type SoundMixProps = {
  trim: VideoTrim;
  duration: number;
  mix: ReviewMix;
  onTrim: (trim: VideoTrim) => void;
};

export type ReviewActionsProps = {
  flow: CreateFlow;
  editor: FilterEditorControls;
  mix: ReviewMix;
  duration: number;
};
