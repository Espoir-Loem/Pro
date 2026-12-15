import type { ReactNode } from "react";
import type { SymbolName } from "./AppIcon";
import type { CameraCapture } from "../hooks/useCameraCapture";
import type { CreatePage } from "../hooks/useCreatePage";
import type { AddChoice, AddKind } from "../utils/addFlow";
import type { CameraKind } from "../utils/capture";
import type { ModeTone } from "../utils/createPage";

export type CreateStageProps = { page: CreatePage; accountName: string; onClose: () => void };

export type ModeBarProps = {
  choices: AddChoice[];
  active: AddKind;
  tone: ModeTone;
  onChoose: (kind: AddKind) => void;
};

export type ModeLabelProps = {
  choice: AddChoice;
  active: boolean;
  tone: ModeTone;
  onChoose: (kind: AddKind) => void;
};

export type ShutterRowProps = { page: CreatePage; kind: CameraKind; capture: CameraCapture };

export type CameraLensProps = { kind: CameraKind; capture: CameraCapture };

export type RoundButtonProps = { label: string; icon: SymbolName; onPress: () => void };

export type SafeStageProps = { className?: string; children: ReactNode };
