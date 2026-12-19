import type { MutableRefObject } from "react";
import type { StyleProp, ViewStyle } from "react-native";

/** The parts of an expo-video player the timeline reads and writes. */
export type VideoPlayerLike = {
  currentTime: number;
  duration: number;
  bufferedPosition: number;
  playing: boolean;
  play: () => void;
  pause: () => void;
};

export type SeekCallbacks = {
  /** Called when a real drag starts, so the covering sound can pause too. */
  onSeekStart?: (() => void) | undefined;
  /** Called when the drag settles or is cancelled. */
  onSeekEnd?: (() => void) | undefined;
};

export type Props = SeekCallbacks & {
  player: VideoPlayerLike | null;
  style?: StyleProp<ViewStyle>;
};

/** Live state of the timeline: playback time, seek gesture and derived progress. */
export type Timeline = SeekCallbacks & {
  player: VideoPlayerLike | null;
  duration: number;
  time: number;
  progress: number;
  buffered: number;
  isSeeking: boolean;
  seekProgress: MutableRefObject<number>;
  trackWidth: MutableRefObject<number>;
  lastSeek: MutableRefObject<number>;
  wasPlaying: MutableRefObject<boolean>;
  engaged: MutableRefObject<boolean>;
  setIsSeeking: (value: boolean) => void;
  setDisplayTime: (value: number) => void;
};
