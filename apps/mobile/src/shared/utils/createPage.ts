import type { CameraKind } from "../types/utils/capture";
import type { ModeTone } from "../types/utils/createPage";

const modeTones: Record<ModeTone, { active: string; idle: string }> = {
  dark: { active: "font-extrabold text-play", idle: "font-semibold text-play/60" },
  light: { active: "font-extrabold text-ink", idle: "font-semibold text-muted" },
};

/** Label style in the mode bar: bold for the active mode, faded for the others. */
export function modeLabelClass(active: boolean, tone: ModeTone): string {
  const style = modeTones[tone];
  return `text-base ${active ? style.active : style.idle}`;
}

/** Core of the shutter: white for a photo, red to film, a red square while filming. */
export function shutterCoreClass(kind: CameraKind, recording: boolean): string {
  if (kind === "photo") return "h-16 w-16 rounded-full bg-play";
  return recording ? "h-8 w-8 rounded-lg bg-record" : "h-16 w-16 rounded-full bg-record";
}

/** Action leaving the review, while the filter is being written into the photos too. */
export function reviewActionLabel(busy: boolean): string {
  return busy ? "Application du filtre…" : "Suivant";
}
