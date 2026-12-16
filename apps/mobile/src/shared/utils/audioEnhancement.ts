import type { AudioPlayer } from "expo-audio";
import type { VideoPlayer } from "expo-video";

/** Full volume for an audio player: tracks are mastered loud, playback never attenuates them. */
export function enhanceAudioPlayer(player: AudioPlayer): void {
  player.volume = 1;
}

/** Full volume for a video player, leaving its muted state to the caller. */
export function enhanceVideoPlayer(player: VideoPlayer): void {
  player.volume = 1;
}
