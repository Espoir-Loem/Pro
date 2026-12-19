import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import type { VideoPlayer } from "expo-video";
import { useDurationReport, useTrimLoop } from "../hooks/useVideoPlayback";
import { useCachedMedia } from "../hooks/useCachedMedia";
import { filterCss } from "../utils/filters";
import type { FilteredVideoProps } from "../types/components/CreatePage";

/** Filmed video in the browser, its filter given as a CSS filter. */
export function FilteredVideo({
  uri,
  filter,
  paused,
  spec,
  trim,
  volume,
  onDuration,
}: FilteredVideoProps) {
  const source = useCachedMedia(uri);
  const player = useVideoPlayer(source, setupPlayer);
  usePlayerState(player, paused, volume);
  useTrimLoop(player, trim);
  useDurationReport(player, onDuration);
  return (
    <VideoView
      player={player}
      style={[StyleSheet.absoluteFill, { filter: spec ? spec.css : filterCss(filter) }]}
      contentFit="cover"
      nativeControls={false}
    />
  );
}

function usePlayerState(player: VideoPlayer, paused: boolean, volume: number | undefined) {
  useEffect(() => {
    if (paused) player.pause();
    else player.play();
  }, [player, paused]);
  useEffect(() => {
    player.volume = volume ?? 0;
  }, [player, volume]);
}

function setupPlayer(player: VideoPlayer) {
  player.loop = true;
}
