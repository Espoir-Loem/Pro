import type { RefObject } from "react";
import type { CameraView } from "expo-camera";
import type { CapturedUri } from "../index";
import type { CameraKind, Facing } from "../utils/capture";

export type CaptureInput = {
  kind: CameraKind;
  onVideo: (uri: CapturedUri) => void;
  onPhoto: (uri: CapturedUri) => void;
};

export type CameraCapture = {
  ref: RefObject<CameraView | null>;
  facing: Facing;
  recording: boolean;
  allowed: boolean;
  requestAccess: () => void;
  flip: () => void;
  shutter: () => void;
};

export type Recording = { recording: boolean; setRecording: (value: boolean) => void };
