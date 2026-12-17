import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { Skia } from "@shopify/react-native-skia";
import { SkiaCamera } from "react-native-vision-camera-skia";
import type { CameraLensProps } from "../types/components/CreatePage";
import type { FilterSpec } from "../types/utils/filters";

/** Phone viewfinder in a dev build: each camera frame is drawn by Skia through the chosen filter. */
export function VisionCameraLens({ capture, spec }: CameraLensProps) {
  const paint = useMemo(() => filterPaint(spec), [spec]);
  return (
    <SkiaCamera
      style={StyleSheet.absoluteFill}
      device={capture.facing}
      isActive
      torchMode={capture.lens.torch ? "on" : "off"}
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

function filterPaint(spec: FilterSpec) {
  const paint = Skia.Paint();
  if (spec.matrix) paint.setColorFilter(Skia.ColorFilter.MakeMatrix([...spec.matrix]));
  return paint;
}
