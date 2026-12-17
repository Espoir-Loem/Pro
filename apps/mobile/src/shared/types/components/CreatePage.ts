import type { ReactNode } from "react";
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
import type { FilterId } from "../utils/filters";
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

export type SoundRowProps = { title: string; active: boolean; onPress: () => void };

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

export type StudioCardProps = {
  choice: StudioChoice;
  onPick: (choice: StudioChoice) => void;
};

export type CameraTopRailProps = { flow: CreateFlow; capture: CameraCapture };

export type StageActionProps = { action: StageAction };

export type AttachmentCardProps = { flow: CreateFlow; kind: ComposerAttachment };
