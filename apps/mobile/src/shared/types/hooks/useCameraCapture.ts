import type { Dispatch, RefObject, SetStateAction } from "react";
import type { CameraView } from "expo-camera";
import type {
  CameraOutput,
  CameraPhotoOutput,
  CameraVideoOutput,
  Recorder,
} from "react-native-vision-camera";
import type { CapturedUri } from "../index";
import type { CameraKind, Facing } from "../utils/capture";
import type { Countdown, MaxDurationSec } from "../utils/cameraOptions";
import type { CountdownPress } from "./useCountdownPress";

export type CaptureInput = {
  kind: CameraKind;
  onVideo: (uri: CapturedUri) => void;
  onPhoto: (uri: CapturedUri) => void;
  torch: boolean;
  countdownSec: Countdown;
  maxDurationSec: MaxDurationSec;
};

/** What the viewfinder needs: vision-camera outputs on a phone, the expo-camera view on the web. */
export type CameraLensBinding = {
  outputs?: CameraOutput[];
  ref?: RefObject<CameraView | null>;
  torch?: boolean;
};

export type CameraCapture = {
  facing: Facing;
  recording: boolean;
  countdownLeft: number;
  allowed: boolean;
  requestAccess: () => void;
  flip: () => void;
  shutter: () => void;
  lens: CameraLensBinding;
};

export type Recording = { recording: boolean; setRecording: (value: boolean) => void };

export type CaptureAccess = { allowed: boolean; requestAccess: () => void };

/** Shared parts of the two capture hooks: facing, recording, countdown, access, lens and its setter. */
export type CaptureTuple = [
  Facing,
  boolean,
  CountdownPress,
  CaptureAccess,
  CameraLensBinding,
  Dispatch<SetStateAction<Facing>>,
];

export type NativeOutputs = {
  photo: CameraPhotoOutput;
  video: CameraVideoOutput;
  recorder: RefObject<Recorder | null>;
};
