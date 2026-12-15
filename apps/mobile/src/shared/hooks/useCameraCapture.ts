import { visionCameraInstalled } from "../utils/cameraBackend";
import { useExpoCapture } from "./useExpoCapture";
import type { CameraCapture, CaptureInput } from "../types/hooks/useCameraCapture";

const visionCapture = visionCameraInstalled() ? require("./useVisionCapture") : null;

/** Phone camera of the create page: vision-camera in a dev build, expo-camera in Expo Go. */
export const useCameraCapture: (input: CaptureInput) => CameraCapture =
  visionCapture?.useVisionCapture ?? useExpoCapture;
