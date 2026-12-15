import { Pressable, StyleSheet, Text, View } from "react-native";

/** Shown instead of the viewfinder until the camera, and the microphone to film, are allowed. */
export function CameraAccess({ onRequest }: { onRequest: () => void }) {
  return (
    <View style={StyleSheet.absoluteFill} className="items-center justify-center gap-4 px-10">
      <Text className="text-center text-base text-play/80">
        Autorisez la caméra et le micro pour filmer ou photographier depuis Pro.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onRequest}
        className="rounded-full bg-play px-6 py-3"
      >
        <Text className="text-base font-bold text-ink">Autoriser la caméra</Text>
      </Pressable>
    </View>
  );
}
