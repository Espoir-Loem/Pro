import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Canvas, ColorMatrix, Image, useVideo } from "@shopify/react-native-skia";
import { filterMatrix, videoFrameRect } from "../utils/filters";
import type { FilteredVideoProps } from "../types/components/CreatePage";

/** Filmed video drawn by Skia with the filter of its author, filling its parent. */
export function FilteredVideo({ uri, filter, paused, spec }: FilteredVideoProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const video = useVideo(uri, { looping: true, paused, volume: 0 });
  const rect = videoFrameRect(size.width, size.height, video.rotation);
  const matrix = spec ? spec.matrix : filterMatrix(filter);
  return (
    <View style={StyleSheet.absoluteFill} onLayout={(event) => setSize(event.nativeEvent.layout)}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Image
          image={video.currentFrame}
          {...rect}
          fit="cover"
          origin={{ x: size.width / 2, y: size.height / 2 }}
          transform={[{ rotate: (rect.degrees * Math.PI) / 180 }]}
        >
          {matrix ? <ColorMatrix matrix={[...matrix]} /> : null}
        </Image>
      </Canvas>
    </View>
  );
}
