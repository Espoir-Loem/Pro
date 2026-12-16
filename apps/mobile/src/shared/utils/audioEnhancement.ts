import type { AudioPlayer } from "expo-audio";

/** Full volume for an audio player: tracks are mastered loud, playback never attenuates them. */
export function enhanceAudioPlayer(player: AudioPlayer): void {
  player.volume = 1;
}

/** Audible gain of the web video chain for a player state, clamped to the player range. */
export function videoChainGain(muted: boolean, volume: number): number {
  return muted ? 0 : Math.min(1, Math.max(0, volume));
}
