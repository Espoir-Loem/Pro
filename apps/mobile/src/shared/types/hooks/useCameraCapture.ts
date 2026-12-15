import type { RefObject } from "react";
import type { CameraView } from "expo-camera";
import type {
  CameraOutput,
  CameraPhotoOutput,
  CameraVideoOutput,
  Recorder,
} from "react-native-vision-camera";
import type { CapturedUri } from "../index";
import type { CameraKind, Facing } from "../utils/capture";

export type CaptureInput = {
  kind: CameraKind;
  onVideo: (uri: CapturedUri) => void;
  onPhoto: (uri: CapturedUri) => void;
};

/** What the viewfinder needs: vision-camera outputs on a phone, the expo-camera view on the web. */
export type CameraLensBinding = {
  outputs?: CameraOutput[];
  ref?: RefObject<CameraView | null>;
};

export type CameraCapture = {
  facing: Facing;
  recording: boolean;
  allowed: boolean;
  requestAccess: () => void;
  flip: () => void;
  shutter: () => void;
  lens: CameraLensBinding;
};

export type Recording = { recording: boolean; setRecording: (value: boolean) => void };

export type NativeOutputs = {
  photo: CameraPhotoOutput;
  video: CameraVideoOutput;
  recorder: RefObject<Recorder | null>;
};
