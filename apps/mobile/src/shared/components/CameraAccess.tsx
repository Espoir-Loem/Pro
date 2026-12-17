import { StyleSheet, View } from "react-native";
import { EmptyState } from "./EmptyState";

/** Shown instead of the viewfinder until the camera, and the microphone to film, are allowed. */
export function CameraAccess({ onRequest }: { onRequest: () => void }) {
  return (
    <View style={StyleSheet.absoluteFill} className="items-center justify-center">
      <EmptyState
        tone="dark"
        title="Caméra et micro nécessaires"
        detail="Autorisez la caméra et le micro pour filmer ou photographier depuis Pro."
        action={{ label: "Autoriser la caméra", onPress: onRequest }}
      />
    </View>
  );
}
