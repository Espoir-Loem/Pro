import type { AudioPlayer } from "expo-audio";

const playing = new Set<AudioPlayer>();

/** Starts a player after pausing every other one: one sound at a time in the app. */
export function playExclusive(player: AudioPlayer): void {
  for (const other of playing) if (other !== player) stopOther(other);
  playing.clear();
  playing.add(player);
  player.play();
}

function stopOther(other: AudioPlayer): void {
  try {
    other.pause();
  } catch {
    playing.delete(other);
  }
}

/** Releases a player from the exclusive set when it stops or unmounts. */
export function releaseAudio(player: AudioPlayer): void {
  playing.delete(player);
}
