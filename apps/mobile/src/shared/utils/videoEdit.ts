import type { TrimPlayer } from "../types/hooks/useTrimmedVideo";
import type { VideoTrim } from "../types/utils/videoEdit";

/** Shortest part kept by the trim, in seconds. */
export const minClipLength = 0.5;

/** Whole clip, played as filmed. */
export const fullTrim: VideoTrim = { start: 0, end: null };

/** Whether the trim cuts anything off the clip. */
export function trimActive(trim: VideoTrim): boolean {
  return trim.start > 0 || trim.end !== null;
}

/** End of the kept part for a known duration, never before its start. */
export function trimEnd(trim: VideoTrim, duration: number): number {
  return Math.max(trim.start, Math.min(trim.end ?? duration, duration));
}

/** Kept length for a known duration. */
export function trimmedLength(trim: VideoTrim, duration: number): number {
  return trimEnd(trim, duration) - trim.start;
}

/** Trim kept inside the clip: handles stop at each other, a minimum part stays selected. */
export function clampedTrim(trim: VideoTrim, duration: number, moved: "start" | "end"): VideoTrim {
  const end = trimEnd(trim, duration);
  if (moved === "start") {
    const start = Math.min(Math.max(trim.start, 0), Math.max(0, end - minClipLength));
    return { start, end: end >= duration ? null : end };
  }
  const nextEnd = Math.max(Math.min(end, duration), trim.start + minClipLength);
  return { start: trim.start, end: nextEnd >= duration ? null : nextEnd };
}

/** Time of the clip as m:ss, for the trim labels. */
export function formatClipTime(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  const rest = String(whole % 60).padStart(2, "0");
  return `${Math.floor(whole / 60)}:${rest}`;
}

/** Sends the player back to the start of the kept part. */
export function seekTrim(player: TrimPlayer, trim: VideoTrim): void {
  player.currentTime = trim.start;
}

/** Brings the player back to the start once it passes the end of the kept part. */
export function loopTrim(player: TrimPlayer, trim: VideoTrim): void {
  if (player.currentTime >= trimEnd(trim, player.duration)) seekTrim(player, trim);
}
