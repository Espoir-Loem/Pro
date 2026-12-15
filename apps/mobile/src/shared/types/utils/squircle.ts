import type { ViewStyle } from "react-native";

export type SquircleStyle = ViewStyle & { cornerShape?: "squircle" };

export type CornerRadii = {
  topLeft: number;
  topRight: number;
  bottomRight: number;
  bottomLeft: number;
};

export type SquircleInput = { width: number; height: number; radii: CornerRadii; inset?: number };

export type CornerParams = {
  r: number;
  p: number;
  arc: number;
  a: number;
  b: number;
  c: number;
  d: number;
};

export type SquircleSpec = {
  radius?: number;
  radii?: CornerRadii;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
};

export type SquircleLayer = { path: string; strokeWidth: number; fallback: ViewStyle };
