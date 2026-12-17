import { useEffect } from "react";
import { useAudioPlayer } from "expo-audio";
import { feedSounds } from "../data/feedSounds";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import type { FeedSoundId } from "../types/utils/feedSound";

/** Plays the chosen sound over the muted preview, looping, and stops with the page. */
export function useSoundPreview(sound: FeedSoundId | null): void {
  const source = sound === null ? undefined : feedSounds[sound].source;
  const player = useAudioPlayer(source);
  useEffect(() => {
    player.loop = true;
    if (sound === null) return;
    playExclusive(player);
  }, [player, sound]);
  useEffect(() => () => releaseAudio(player), [player]);
}
