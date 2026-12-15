import { placeholderImages } from "../data/placeholderImages";
import type { CapturedUri, PhotoRef, PlaceholderKey } from "../types";
import type { AddKind } from "../types/utils/addFlow";
import type { CameraKind, Facing, ShutterAction } from "../types/utils/capture";

const capturedPrefix = /^(file|blob|data|content|ph|https?):/;

/** Whether the mode opens the camera viewfinder. */
export function isCameraKind(kind: AddKind): kind is CameraKind {
  return kind === "video" || kind === "photo";
}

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

/** Whether the camera stage is shown instead of the form. */
export function showsCamera(kind: AddKind, index: number, gallery: boolean): boolean {
  return isCameraKind(kind) && index === 0 && !gallery;
}
