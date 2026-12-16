import { useEffect } from "react";
import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import type { AudioPlayer } from "expo-audio";
import type { FeedSound } from "../types/utils/feedSound";
import { enhanceAudioPlayer } from "../utils/audioEnhancement";
import { playExclusive, releaseAudio } from "../utils/audioFocus";

/** The sound of the video on screen, looped and heard even with the silent switch on. */
export function useFeedSound(sound: FeedSound | null, playing: boolean) {
  const player = useAudioPlayer(sound?.source);
  useEffect(() => prepare(player), [player]);
  useEffect(() => () => releaseAudio(player), [player]);
  useEffect(() => toggle(player, sound !== null && playing), [player, playing, sound]);
}

function prepare(player: AudioPlayer) {
  enhanceAudioPlayer(player);
  player.loop = true;
  void setAudioModeAsync({ playsInSilentMode: true });
}

function toggle(player: AudioPlayer, playing: boolean) {
  if (playing) return playExclusive(player);
  if (player.playing) player.pause();
  releaseAudio(player);
}
