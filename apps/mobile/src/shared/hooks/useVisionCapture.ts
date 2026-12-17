import { useMemo, useRef, useState } from "react";
import {
  useCameraPermission,
  useMicrophonePermission,
  usePhotoOutput,
  useVideoOutput,
} from "react-native-vision-camera";
import type { CameraPhotoOutput, Recorder } from "react-native-vision-camera";
import { assembleCapture, cameraAllowed, fileUri, shutterAction } from "../utils/capture";
import { useCountdownPress } from "./useCountdownPress";
import type { CapturedUri } from "../types";
import type {
  CameraCapture,
  CaptureInput,
  CaptureTuple,
  NativeOutputs,
  Recording,
} from "../types/hooks/useCameraCapture";
import type { CameraKind, Facing } from "../types/utils/capture";

/** Phone camera of the create page with vision-camera: permissions, lens, photo and filming. */
export function useVisionCapture(input: CaptureInput): CameraCapture {
  return assembleCapture(useVisionParts(input));
}

function useVisionParts(input: CaptureInput): CaptureTuple {
  const [facing, setFacing] = useState<Facing>("back");
  const [recording, setRecording] = useState(false);
  const outputs = useOutputs(input.kind);
  const access = useCameraAccess(input.kind);
  const lens = useLens(input.kind, outputs, input.torch);
  const countdown = useVisionCountdown(input, outputs, recording, setRecording);
  return [facing, recording, countdown, access, lens, setFacing];
}

function useVisionCountdown(
  input: CaptureInput,
  outputs: NativeOutputs,
  recording: boolean,
  setRecording: Recording["setRecording"],
) {
  return useCountdownPress(input.countdownSec, () =>
    press(outputs, input, { recording, setRecording }),
  );
}

/** Outputs kept stable between renders, so the camera session is not configured again. */
function useLens(kind: CameraKind, outputs: NativeOutputs, torch: boolean) {
  const { photo, video } = outputs;
  return useMemo(
    () => ({ outputs: kind === "video" ? [video] : [photo], torch }),
    [kind, photo, video, torch],
  );
}

function useOutputs(kind: CameraKind): NativeOutputs {
  const photo = usePhotoOutput({ quality: 0.9 });
  const video = useVideoOutput({ enableAudio: kind === "video" });
  const recorder = useRef<Recorder | null>(null);
  return { photo, video, recorder };
}

function useCameraAccess(kind: CameraKind) {
  const camera = useCameraPermission();
  const microphone = useMicrophonePermission();
  const allowed = cameraAllowed(kind, camera.hasPermission, microphone.hasPermission);
  const requestAccess = () => {
    void camera.requestPermission().then(() => kind === "video" && microphone.requestPermission());
  };
  return { allowed, requestAccess };
}

function press(outputs: NativeOutputs, input: CaptureInput, state: Recording) {
  const action = shutterAction(input.kind, state.recording);
  if (action === "photo") return takePhoto(outputs.photo, input.onPhoto);
  if (action === "stop") return void outputs.recorder.current?.stopRecording();
  void film(outputs, input, state);
}

function takePhoto(output: CameraPhotoOutput, onPhoto: (uri: CapturedUri) => void) {
  void output.capturePhotoToFile({}, {}).then((file) => onPhoto(fileUri(file.filePath)));
}

/** Films up to the chosen duration; the clip is handed over once the recorder has finished. */
async function film(outputs: NativeOutputs, input: CaptureInput, state: Recording) {
  const recorder = await outputs.video.createRecorder({ maxDuration: input.maxDurationSec });
  outputs.recorder.current = recorder;
  state.setRecording(true);
  const finish = () => state.setRecording(false);
  await recorder.startRecording((path) => {
    finish();
    input.onVideo(fileUri(path));
  }, finish);
}
