import { useEffect } from "react";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import type { AudioPlayer } from "expo-audio";
import { enhanceAudioPlayer } from "../utils/audioEnhancement";
import { voiceView } from "../utils/voiceNote";
import type { VoicePlayer } from "../types/hooks/useVoice";
import type { VoiceNote, VoicePlayerAction } from "../types/utils/voiceNote";

/** Playback of one voice note: play, pause, start over once heard to the end. */
export function useVoicePlayer(note: VoiceNote): VoicePlayer {
  const player = useAudioPlayer(note.uri);
  useEffect(() => enhanceAudioPlayer(player), [player]);
  const { action, ...view } = voiceView(useAudioPlayerStatus(player), note.seconds);
  return { ...view, toggle: () => void run(player, action) };
}

async function run(player: AudioPlayer, action: VoicePlayerAction) {
  if (action === "pause") return player.pause();
  if (action === "restart") await player.seekTo(0);
  player.play();
}
