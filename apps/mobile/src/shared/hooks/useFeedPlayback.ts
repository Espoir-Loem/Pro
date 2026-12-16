import { useEffect } from "react";
import type { VideoPlayer } from "expo-video";
import { enhanceVideoPlayer } from "../utils/enhanceVideoPlayer";

/** Plays the video only while its page fills the screen; its own audio is kept unless a sound covers it. */
export function useFeedPlayback(player: VideoPlayer, playing: boolean, covered: boolean) {
  useEffect(() => prepare(player, covered), [player, covered]);
  useEffect(() => applyPlay(player, playing), [player, playing]);
}

function prepare(player: VideoPlayer, covered: boolean) {
  enhanceVideoPlayer(player);
  player.loop = true;
  player.muted = covered;
}

function applyPlay(player: VideoPlayer, playing: boolean) {
  if (playing) player.play();
  else if (player.playing) player.pause();
}
