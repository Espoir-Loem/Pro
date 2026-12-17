import { CameraView } from "expo-camera";
import { StyleSheet } from "react-native";
import { cameraModeOf } from "../utils/capture";
import type { CameraLensProps } from "../types/components/CreatePage";

/** Browser and Expo Go viewfinder with expo-camera, the filter given as a CSS filter. */
export function ExpoCameraLens({ kind, capture, spec }: CameraLensProps) {
  return (
    <CameraView
      ref={capture.lens.ref}
      style={[StyleSheet.absoluteFill, { filter: spec.css }]}
      facing={capture.facing}
      mode={cameraModeOf(kind)}
      enableTorch={capture.lens.torch ?? false}
    />
  );
}
