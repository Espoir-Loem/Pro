import type { LayoutSize } from "../hooks/useLayoutSize";
import type { Glow, GlowBlob } from "../utils/glow";
import type { ReactNode } from "react";
import type { ImageSourcePropType, StyleProp, ViewStyle } from "react-native";
import type { SquircleSpec } from "../utils/squircle";

export type Props = SquircleSpec & {
  glow?: Glow;
  image?: ImageSourcePropType;
  className?: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export type GlowProps = { glow: Glow; path: string; size: LayoutSize };

export type SpotProps = { id: string; blob: GlowBlob; size: LayoutSize };

export type ImageProps = {
  image: ImageSourcePropType;
  path: string;
  size: LayoutSize;
};

export type BackdropProps = Props & { path: string; strokeWidth: number; size: LayoutSize };
