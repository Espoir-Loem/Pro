import { useEffect } from "react";
import type { VideoPlayer } from "expo-video";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import { feedBufferOptions } from "../utils/feedPlayback";
import { enhanceVideoPlayer } from "../utils/enhanceVideoPlayer";

/** Plays the video only while its page fills the screen; its own audio is kept unless a sound covers it, and then joins the exclusive set like voice notes so only the current card is heard. */
export function useFeedPlayback(player: VideoPlayer, playing: boolean, covered: boolean) {
  useEffect(() => prepare(player, covered), [player, covered]);
  useEffect(() => applyPlay(player, playing, covered), [player, playing, covered]);
  useEffect(() => () => releaseAudio(player), [player]);
}

function prepare(player: VideoPlayer, covered: boolean) {
  enhanceVideoPlayer(player);
  player.loop = true;
  player.bufferOptions = feedBufferOptions;
  player.muted = covered;
}

function applyPlay(player: VideoPlayer, playing: boolean, covered: boolean) {
  if (playing && covered) player.play();
  else if (playing) playExclusive(player);
  else releaseAudio(player);
}
