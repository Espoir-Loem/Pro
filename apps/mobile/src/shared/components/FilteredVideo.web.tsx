import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import type { VideoPlayer } from "expo-video";
import { filterCss } from "../utils/filters";
import type { FilteredVideoProps } from "../types/components/CreatePage";

/** Filmed video in the browser, its filter given as a CSS filter. */
export function FilteredVideo({ uri, filter, paused, spec }: FilteredVideoProps) {
  const player = useVideoPlayer(uri, setupPlayer);
  useEffect(() => {
    if (paused) player.pause();
    else player.play();
  }, [player, paused]);
  return (
    <VideoView
      player={player}
      style={[StyleSheet.absoluteFill, { filter: spec ? spec.css : filterCss(filter) }]}
      contentFit="cover"
      nativeControls={false}
    />
  );
}

function setupPlayer(player: VideoPlayer) {
  player.loop = true;
  player.muted = true;
}
