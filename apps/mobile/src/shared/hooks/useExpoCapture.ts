import { useRef, useState } from "react";
import { useCameraPermissions, useMicrophonePermissions } from "expo-camera";
import type { CameraView } from "expo-camera";
import { asCapturedUri, cameraAllowed, nextFacing, shutterAction } from "../utils/capture";
import type { CameraCapture, CaptureInput, Recording } from "../types/hooks/useCameraCapture";
import type { Facing } from "../types/utils/capture";

/** Browser and Expo Go camera of the create page with expo-camera: permissions, lens, photo and filming. */
export function useExpoCapture(input: CaptureInput): CameraCapture {
  const ref = useRef<CameraView | null>(null);
  const [facing, setFacing] = useState<Facing>("back");
  const [recording, setRecording] = useState(false);
  const access = useCameraAccess(input);
  const flip = () => setFacing(nextFacing);
  const shutter = () => press(ref.current, input, { recording, setRecording });
  return { facing, recording, ...access, flip, shutter, lens: { ref } };
}

function useCameraAccess({ kind }: CaptureInput) {
  const [camera, requestCamera] = useCameraPermissions();
  const [microphone, requestMicrophone] = useMicrophonePermissions();
  const allowed = cameraAllowed(kind, camera?.granted ?? false, microphone?.granted ?? false);
  const requestAccess = () => {
    void requestCamera().then(() => (kind === "video" ? requestMicrophone() : null));
  };
  return { allowed, requestAccess };
}

function press(camera: CameraView | null, input: CaptureInput, state: Recording) {
  if (!camera) return;
  const action = shutterAction(input.kind, state.recording);
  if (action === "photo") return takePhoto(camera, input.onPhoto);
  if (action === "stop") return camera.stopRecording();
  film(camera, input.onVideo, state);
}

function takePhoto(camera: CameraView, onPhoto: CaptureInput["onPhoto"]) {
  void camera.takePictureAsync({ quality: 0.8 }).then((picture) => {
    const uri = asCapturedUri(picture.uri);
    if (uri) onPhoto(uri);
  });
}

function film(camera: CameraView, onVideo: CaptureInput["onVideo"], state: Recording) {
  state.setRecording(true);
  const recorded = camera.recordAsync({ maxDuration: 60 });
  void recorded
    .then((video) => deliver(video?.uri, onVideo))
    .finally(() => state.setRecording(false));
}

function deliver(raw: string | undefined, onVideo: CaptureInput["onVideo"]) {
  const uri = asCapturedUri(raw ?? "");
  if (uri) onVideo(uri);
}
