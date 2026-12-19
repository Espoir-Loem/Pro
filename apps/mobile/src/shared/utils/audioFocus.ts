import type { ExclusivePlayer } from "../types/utils/audioFocus";

const playing = new Set<ExclusivePlayer>();

/** Starts a player after pausing every other one: one sound at a time in the app. */
export function playExclusive(player: ExclusivePlayer): void {
  for (const other of playing) if (other !== player) stopOther(other);
  playing.clear();
  playing.add(player);
  player.play();
}

function stopOther(other: ExclusivePlayer): void {
  try {
    other.pause();
  } catch {
    playing.delete(other);
  }
}

/** Pauses a player and removes it from the exclusive set when it stops or unmounts. */
export function releaseAudio(player: ExclusivePlayer): void {
  stopOther(player);
  playing.delete(player);
}
