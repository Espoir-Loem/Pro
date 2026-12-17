import { placeholderImages } from "../data/placeholderImages";
import type { CapturedUri, PhotoRef, PlaceholderKey } from "../types";
import type { CameraKind, Facing, PickerResult, ShutterAction } from "../types/utils/capture";
import type { CameraCapture, CaptureTuple } from "../types/hooks/useCameraCapture";

const capturedPrefix = /^(file|blob|data|content|ph|https?):/;

/** Camera mode matching the content kind. */
export function cameraModeOf(kind: CameraKind): "video" | "picture" {
  return kind === "video" ? "video" : "picture";
}

/** Other camera of the phone. */
export function nextFacing(facing: Facing): Facing {
  return facing === "back" ? "front" : "back";
}

/** Spoken name of the shutter button. */
export function shutterLabel(kind: CameraKind, recording: boolean): string {
  if (kind === "photo") return "Prendre une photo";
  return recording ? "Arrêter de filmer" : "Filmer";
}

/** Label of the button leaving the photo camera, with the count taken. */
export function photoNextLabel(count: number): string {
  return count > 0 ? `Suivant (${count})` : "Suivant";
}

/** The uri as a captured file address, or null when it is not one. */
export function asCapturedUri(uri: string): CapturedUri | null {
  return capturedPrefix.test(uri) ? (uri as CapturedUri) : null;
}

/** Image source of a sample photo or of a photo taken with the camera. */
export function photoSource(ref: PhotoRef): number | { uri: string } {
  return ref in placeholderImages ? placeholderImages[ref as PlaceholderKey] : { uri: ref };
}

/** What the shutter does now: take a photo, start filming or stop. */
export function shutterAction(kind: CameraKind, recording: boolean): ShutterAction {
  if (kind === "photo") return "photo";
  return recording ? "stop" : "start";
}

/** Whether the camera may open: the microphone is needed only to film. */
export function cameraAllowed(kind: CameraKind, camera: boolean, microphone: boolean): boolean {
  return camera && (kind === "photo" || microphone);
}

/** File address of a path written by the camera, which may lack the file scheme. */
export function fileUri(path: string): CapturedUri {
  return path.startsWith("file://") ? (path as CapturedUri) : `file://${path}`;
}

/** Assembles the capture journal from the shared hook parts. */
export function assembleCapture(parts: CaptureTuple): CameraCapture {
  return { ...faceState(parts), ...parts[3], lens: parts[4] };
}

function faceState(parts: CaptureTuple) {
  const [facing, recording, countdown, , , setFacing] = parts;
  return {
    facing,
    recording,
    countdownLeft: countdown.left,
    flip: () => setFacing(nextFacing),
    shutter: countdown.press,
  };
}

/** Addresses of the files picked in the gallery, none when the picker was dismissed. */
export function pickedUris(result: PickerResult): CapturedUri[] {
  if (result.canceled || result.assets === null) return [];
  return result.assets.flatMap((asset) => asCapturedUri(asset.uri) ?? []);
}
