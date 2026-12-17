import type { VideoTrim } from "../utils/videoEdit";

/** Player shape the trim loop drives: expo-video player, times in seconds. */
export type TrimPlayer = { currentTime: number; duration: number };

/** Skia video surface, its times in milliseconds. */
export type SkiaTrimVideo = {
  duration: () => number;
  currentTime: () => number;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
};

/** Options the filtered video passes to its playback: sound level, kept part and duration report. */
export type TrimmedVideoOptions = {
  trim?: VideoTrim | undefined;
  volume?: number | undefined;
  onDuration?: ((seconds: number) => void) | undefined;
};
