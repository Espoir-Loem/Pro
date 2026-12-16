import type { AudioPlayer } from "expo-audio";

const playing = new Set<AudioPlayer>();

/** Starts a player after pausing every other one: one sound at a time in the app. */
export function playExclusive(player: AudioPlayer): void {
  for (const other of playing) if (other !== player) other.pause();
  playing.clear();
  playing.add(player);
  player.play();
}

/** Releases a player from the exclusive set when it pauses. */
export function releaseAudio(player: AudioPlayer): void {
  playing.delete(player);
}
