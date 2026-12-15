import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { Skia } from "@shopify/react-native-skia";
import { SkiaCamera } from "react-native-vision-camera-skia";
import { filterMatrix } from "../utils/filters";
import type { CameraLensProps } from "../types/components/CreatePage";
import type { FilterId } from "../types/utils/filters";

/** Phone viewfinder in a dev build: each camera frame is drawn by Skia through the chosen filter. */
export function VisionCameraLens({ capture, filter }: CameraLensProps) {
  const paint = useMemo(() => filterPaint(filter), [filter]);
  return (
    <SkiaCamera
      style={StyleSheet.absoluteFill}
      device={capture.facing}
      isActive
      outputs={capture.lens.outputs ?? noOutputs}
      onFrame={(frame, render) => {
        "worklet";
        render(({ frameTexture, canvas }) => canvas.drawImage(frameTexture, 0, 0, paint));
        frame.dispose();
      }}
    />
  );
}

const noOutputs: [] = [];

function filterPaint(filter: FilterId) {
  const paint = Skia.Paint();
  const matrix = filterMatrix(filter);
  if (matrix) paint.setColorFilter(Skia.ColorFilter.MakeMatrix([...matrix]));
  return paint;
}
