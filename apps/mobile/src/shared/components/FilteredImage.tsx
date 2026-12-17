import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Canvas, ColorMatrix, Image, useImage } from "@shopify/react-native-skia";
import { filterMatrix } from "../utils/filters";
import type { FilteredImageProps } from "../types/components/CreatePage";

/** Photo drawn by Skia with the filter being tried, before it is written into the file. */
export function FilteredImage({ uri, filter, spec }: FilteredImageProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const image = useImage(uri);
  const matrix = spec ? spec.matrix : filterMatrix(filter);
  return (
    <View className="flex-1" onLayout={(event) => setSize(event.nativeEvent.layout)}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Image image={image} x={0} y={0} width={size.width} height={size.height} fit="cover">
          {matrix ? <ColorMatrix matrix={[...matrix]} /> : null}
        </Image>
      </Canvas>
    </View>
  );
}
