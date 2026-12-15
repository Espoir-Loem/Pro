import { useMemo, useRef, useState } from "react";
import {
  useCameraPermission,
  useMicrophonePermission,
  usePhotoOutput,
  useVideoOutput,
} from "react-native-vision-camera";
import type { CameraPhotoOutput, Recorder } from "react-native-vision-camera";
import { cameraAllowed, fileUri, nextFacing, shutterAction } from "../utils/capture";
import type { CapturedUri } from "../types";
import type {
  CameraCapture,
  CaptureInput,
  NativeOutputs,
  Recording,
} from "../types/hooks/useCameraCapture";
import type { CameraKind, Facing } from "../types/utils/capture";

/** Phone camera of the create page with vision-camera: permissions, lens, photo and filming. */
export function useVisionCapture(input: CaptureInput): CameraCapture {
  const [facing, setFacing] = useState<Facing>("back");
  const [recording, setRecording] = useState(false);
  const outputs = useOutputs(input.kind);
  const access = useCameraAccess(input.kind);
  const shutter = () => press(outputs, input, { recording, setRecording });
  const lens = useLens(input.kind, outputs);
  return { facing, recording, ...access, flip: () => setFacing(nextFacing), shutter, lens };
}

/** Outputs kept stable between renders, so the camera session is not configured again. */
function useLens(kind: CameraKind, outputs: NativeOutputs) {
  const { photo, video } = outputs;
  return useMemo(() => ({ outputs: kind === "video" ? [video] : [photo] }), [kind, photo, video]);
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
  void film(outputs, input.onVideo, state);
}

function takePhoto(output: CameraPhotoOutput, onPhoto: (uri: CapturedUri) => void) {
  void output.capturePhotoToFile({}, {}).then((file) => onPhoto(fileUri(file.filePath)));
}

/** Films for one minute at most; the clip is handed over once the recorder has finished. */
async function film(outputs: NativeOutputs, onVideo: (uri: CapturedUri) => void, state: Recording) {
  const recorder = await outputs.video.createRecorder({ maxDuration: 60 });
  outputs.recorder.current = recorder;
  state.setRecording(true);
  const finish = () => state.setRecording(false);
  await recorder.startRecording((path) => {
    finish();
    onVideo(fileUri(path));
  }, finish);
}
