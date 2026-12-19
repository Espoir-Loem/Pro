import { useEffect } from "react";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import type { AudioPlayer } from "expo-audio";
import { useCachedMedia } from "./useCachedMedia";
import { enhanceAudioPlayer } from "../utils/audioEnhancement";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import { voiceView } from "../utils/voiceNote";
import type { VoiceNote } from "../types/utils/voiceNote";
import type { VoicePlayer } from "../types/hooks/useVoice";

/** Playback of one voice note with professional audio processing. */
export function useVoicePlayer(note: VoiceNote): VoicePlayer {
  const source = useCachedMedia(note.uri);
  const player = useAudioPlayer(source);
  useEffect(() => enhanceAudioPlayer(player), [player]);
  useEffect(() => () => releaseAudio(player), [player]);

  const { action, ...view } = voiceView(useAudioPlayerStatus(player), note.seconds);
  return { ...view, toggle: () => void run(player, action) };
}

async function run(player: AudioPlayer, action: "pause" | "restart" | "play") {
  if (action === "pause") {
    if (player.playing) player.pause();
    return releaseAudio(player);
  }
  if (action === "restart") await player.seekTo(0);
  playExclusive(player);
}
