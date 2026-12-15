import type { ReactNode } from "react";
import type { ViewStyle } from "react-native";
import type { AnimatedStyle } from "react-native-reanimated";

export type Props = {
  visible: boolean;
  onClose: () => void;
  onBack?: (() => void) | undefined;
  children: ReactNode;
};

export type MotionStyle = AnimatedStyle<ViewStyle>;

export type OverlayProps = { onClose: () => void; style: MotionStyle };

export type CardProps = { style: MotionStyle; children: ReactNode };
