import type { ViewStyle } from "react-native";

export type SquircleStyle = ViewStyle & { cornerShape?: "squircle" };

export const squircle: SquircleStyle = {
  borderCurve: "continuous",
  cornerShape: "squircle",
};
