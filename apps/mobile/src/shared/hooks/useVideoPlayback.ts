import { useEffect } from "react";
import { loopTrim, seekTrim, trimActive } from "../utils/videoEdit";
import type { TrimPlayer } from "../types/hooks/useTrimmedVideo";
import type { VideoTrim } from "../types/utils/videoEdit";

const trimTickMs = 100;
const durationTickMs = 200;

/** Keeps an expo-video player inside the trimmed part, checking the position every tick. */
export function useTrimLoop(player: TrimPlayer | null, trim: VideoTrim | undefined): void {
  useEffect(() => {
    if (!player || !trim || !trimActive(trim)) return;
    seekTrim(player, trim);
    const timer = setInterval(() => loopTrim(player, trim), trimTickMs);
    return () => clearInterval(timer);
  }, [player, trim]);
}

/** Reports the clip duration once the player knows it, then stops checking. */
export function useDurationReport(
  player: { duration: number } | null,
  onDuration: ((seconds: number) => void) | undefined,
): void {
  useEffect(() => {
    if (!player || !onDuration) return;
    const timer = setInterval(
      () => reportDuration(player.duration, onDuration, timer),
      durationTickMs,
    );
    return () => clearInterval(timer);
  }, [player, onDuration]);
}

function reportDuration(
  duration: number,
  onDuration: (seconds: number) => void,
  timer: ReturnType<typeof setInterval>,
): void {
  if (duration <= 0) return;
  onDuration(duration);
  clearInterval(timer);
}
