import { CameraView } from "expo-camera";
import { StyleSheet } from "react-native";
import { cameraModeOf } from "../utils/capture";
import { filterCss } from "../utils/filters";
import type { CameraLensProps } from "../types/components/CreatePage";

/** Browser and Expo Go viewfinder with expo-camera, the filter given as a CSS filter. */
export function ExpoCameraLens({ kind, capture, filter }: CameraLensProps) {
  return (
    <CameraView
      ref={capture.lens.ref}
      style={[StyleSheet.absoluteFill, { filter: filterCss(filter) }]}
      facing={capture.facing}
      mode={cameraModeOf(kind)}
    />
  );
}
