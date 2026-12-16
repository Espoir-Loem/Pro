import type { ReactNode } from "react";
import type { CameraCapture } from "../hooks/useCameraCapture";
import type { CreateFlow } from "../hooks/useCreateFlow";
import type { CameraKind } from "../utils/capture";
import type {
  AttachmentEditor,
  CaptureMode,
  ComposerAttachment,
  ModeChoice,
  ToolChoice,
} from "../utils/createFlow";
import type { ModeTone } from "../utils/createPage";
import type { FeedSoundId } from "../utils/feedSound";
import type { FilterId } from "../utils/filters";
import type { SymbolName } from "./AppIcon";

export type CreateStageProps = { flow: CreateFlow; accountName: string };

export type EditorStageProps = CreateStageProps & { editor: AttachmentEditor };

export type ModeBarProps = {
  choices: ModeChoice[];
  active: CaptureMode;
  tone: ModeTone;
  onChoose: (mode: CaptureMode) => void;
};

export type ModeLabelProps = {
  choice: ModeChoice;
  active: boolean;
  tone: ModeTone;
  onChoose: (mode: CaptureMode) => void;
};

export type ShutterRowProps = { flow: CreateFlow; kind: CameraKind; capture: CameraCapture };

export type CameraLensProps = { kind: CameraKind; capture: CameraCapture; filter: FilterId };

export type RoundButtonProps = { label: string; icon: SymbolName; onPress: () => void };

export type SafeStageProps = { className?: string; children: ReactNode };

export type FilterStripProps = { active: FilterId; onChoose: (filter: FilterId) => void };

export type FilterSwatchProps = {
  id: FilterId;
  label: string;
  swatch: string;
  active: boolean;
  onChoose: (filter: FilterId) => void;
};

export type SoundStripProps = {
  active: FeedSoundId | null;
  onChoose: (sound: FeedSoundId | null) => void;
};

export type SoundChipProps = { label: string; active: boolean; onPress: () => void };

export type FilteredVideoProps = { uri: string; filter: FilterId | undefined; paused: boolean };

export type FilteredImageProps = { uri: string; filter: FilterId };

export type StageAction = { label: string; enabled: boolean; onPress: () => void };

export type StageHeaderProps = {
  title: string;
  icon: SymbolName;
  onBack: () => void;
  action?: StageAction;
};

export type ToolbarProps = { tools: ToolChoice[]; onPick: (tool: ToolChoice) => void };

export type ToolButtonProps = { tool: ToolChoice; onPick: (tool: ToolChoice) => void };

export type CameraTopRailProps = {
  flow: CreateFlow;
  capture: CameraCapture;
  onFilters: () => void;
  onSounds: () => void;
};

export type StageActionProps = { action: StageAction };

export type AttachmentCardProps = { flow: CreateFlow; kind: ComposerAttachment };
