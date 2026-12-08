import { Animated } from "react-native";
import { BlurView } from "expo-blur";
import type { Props } from "../types/components/TransitionBlur";

export function TransitionBlur({ opacity }: Props) {
  return (
    <Animated.View style={[overlayStyle, { opacity }]} pointerEvents="none">
      <BlurView intensity={16} tint="light" style={overlayStyle} />
    </Animated.View>
  );
}

const overlayStyle = { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 };
