import type { VideoPlayer } from "expo-video";

/** Full volume for a native video player, leaving its muted state to the caller. */
export function enhanceVideoPlayer(player: VideoPlayer): void {
  player.volume = 1;
}
