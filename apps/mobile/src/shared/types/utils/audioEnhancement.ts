import type { VideoPlayer } from "expo-video";

/** Everything needed to route one mounted web video element through its chain. */
export type VideoInsertTarget = {
  player: VideoPlayer;
  context: AudioContext;
  source: MediaElementAudioSourceNode;
};

/** Structural view of a web video player: the view it is currently mounted in. */
export type MountedVideosTarget = { _mountedVideos?: Set<HTMLVideoElement> };

/** Structural view of a web video player: event subscription of the shared object. */
export type VideoEventTarget = {
  addListener?: (
    event: string,
    listener: (payload: { muted?: boolean; volume?: number }) => void,
  ) => { remove(): void };
};
