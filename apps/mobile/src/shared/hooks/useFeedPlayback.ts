import { useEffect } from "react";
import type { VideoPlayer } from "expo-video";

/** Plays the video only while its page fills the screen; its own audio is kept unless a sound covers it. */
export function useFeedPlayback(player: VideoPlayer, playing: boolean, covered: boolean) {
  useEffect(() => {
    player.loop = true;
    player.muted = covered;
  }, [player, covered]);
  useEffect(() => {
    if (playing) player.play();
    else player.pause();
  }, [player, playing]);
}
