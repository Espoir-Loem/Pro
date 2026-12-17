import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { Canvas, ColorMatrix, Image, useVideo } from "@shopify/react-native-skia";
import { useAnimatedReaction, useSharedValue } from "react-native-reanimated";
import { filterMatrix, videoFrameRect } from "../utils/filters";
import { trimEnd } from "../utils/videoEdit";
import type {
  FilteredVideoProps,
  TrimmedSkiaProps,
  VideoSize,
  VideoSizeSetter,
} from "../types/components/CreatePage";

/** Filmed video drawn by Skia with the filter of its author, filling its parent. */
export function FilteredVideo(props: FilteredVideoProps) {
  const [size, setSize] = useState<VideoSize>({ width: 0, height: 0 });
  const onSize = (width: number, height: number) => setSize({ width, height });
  return <VideoCanvas {...props} size={size} onSize={onSize} />;
}

function VideoCanvas({
  size,
  onSize,
  ...props
}: FilteredVideoProps & { size: VideoSize; onSize: VideoSizeSetter }) {
  const { uri, filter, paused, spec, trim, volume, onDuration } = props;
  const seek = useSharedValue<number | null>(null);
  const video = useVideo(uri, { looping: true, paused, volume: volume ?? 0, seek });
  useTrimmedSkia({ video, trim, seek, onDuration });
  const rect = videoFrameRect(size.width, size.height, video.rotation);
  const matrix = spec ? spec.matrix : filterMatrix(filter);
  return (
    <View
      style={StyleSheet.absoluteFill}
      onLayout={(event) => onSize(event.nativeEvent.layout.width, event.nativeEvent.layout.height)}
    >
      <Canvas style={StyleSheet.absoluteFill}>
        <Image
          image={video.currentFrame}
          {...rect}
          fit="cover"
          origin={centerOf(size)}
          transform={turn(rect.degrees)}
        >
          {matrix ? <ColorMatrix matrix={[...matrix]} /> : null}
        </Image>
      </Canvas>
    </View>
  );
}

function useTrimmedSkia({ video, trim, seek, onDuration }: TrimmedSkiaProps) {
  const startMs = (trim?.start ?? 0) * 1000;
  const endMs = trim ? trimEnd(trim, video.duration / 1000) * 1000 : 0;
  useReportedDuration(video.duration, onDuration);
  useEffect(() => {
    if (trim) seek.value = startMs;
  }, [seek, startMs, trim]);
  useAnimatedReaction(
    () => video.currentTime.value,
    (time) => {
      if (endMs > startMs && time >= endMs) seek.value = startMs;
    },
  );
}

function useReportedDuration(durationMs: number, onDuration?: (seconds: number) => void) {
  useEffect(() => {
    if (onDuration && durationMs > 0) onDuration(durationMs / 1000);
  }, [durationMs, onDuration]);
}

function centerOf(size: VideoSize) {
  return { x: size.width / 2, y: size.height / 2 };
}

function turn(degrees: number) {
  return [{ rotate: (degrees * Math.PI) / 180 }];
}
