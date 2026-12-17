import { useEffect } from "react";
import { useAudioPlayer } from "expo-audio";
import { feedSounds } from "../data/feedSounds";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import type { FeedSoundId } from "../types/utils/feedSound";

/** Plays the chosen sound over the preview, at the given level, looping, and stops with the page. */
export function useSoundPreview(sound: FeedSoundId | null, volume = 1): void {
  const source = sound === null ? undefined : feedSounds[sound].source;
  const player = useAudioPlayer(source);
  useEffect(() => {
    Object.assign(player, { loop: true, volume });
    if (sound === null) return;
    playExclusive(player);
  }, [player, sound, volume]);
  useEffect(() => () => releaseAudio(player), [player]);
}
