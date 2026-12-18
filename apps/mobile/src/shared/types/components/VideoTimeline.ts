import type { MutableRefObject } from "react";
import type { StyleProp, ViewStyle } from "react-native";

/** The parts of an expo-video player the timeline reads and writes. */
export type VideoPlayerLike = {
  currentTime: number;
  duration: number;
  bufferedPosition: number;
};

export type Props = { player: VideoPlayerLike | null; style?: StyleProp<ViewStyle> };

/** Live state of the timeline: playback time, seek gesture and derived progress. */
export type Timeline = {
  player: VideoPlayerLike | null;
  duration: number;
  progress: number;
  buffered: number;
  isSeeking: boolean;
  seekProgress: MutableRefObject<number>;
  trackWidth: MutableRefObject<number>;
  setIsSeeking: (value: boolean) => void;
  setDisplayTime: (value: number) => void;
};
