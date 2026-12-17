import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { squircleLayer } from "../utils/squirclePath";
import { SquircleGlow } from "./SquircleGlow";
import { SquircleImage } from "./SquircleImage";
import type { BackdropProps, Props } from "../types/components/SquircleView";

/** Own stacking context, so the layer below can sit behind every child, even an SVG. */
const stackRoot = { zIndex: 0 } as const;

const behindContent = { zIndex: -1 } as const;

/** Box with iOS continuous corners on every platform, drawn in SVG behind its content. */
export function SquircleView({ className = "", style, children, ...spec }: Props) {
  const { size, onLayout } = useLayoutSize();
  const layer = squircleLayer(size, spec);
  return (
    <View onLayout={onLayout} className={className} style={[stackRoot, style, layer.fallback]}>
      <SquircleBackdrop {...spec} path={layer.path} strokeWidth={layer.strokeWidth} size={size} />
      {children}
    </View>
  );
}

function SquircleBackdrop(props: BackdropProps) {
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, behindContent]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <SquircleDrawing {...props} />
    </View>
  );
}

function SquircleDrawing({ fill, stroke, glow, image, path, strokeWidth, size }: BackdropProps) {
  return (
    <Svg width={size.width} height={size.height}>
      <Path d={path} fill={fill} />
      {image ? <SquircleImage image={image} path={path} size={size} /> : null}
      {glow && path ? <SquircleGlow glow={glow} path={path} size={size} /> : null}
      <Path d={path} fill="none" stroke={stroke ?? "none"} strokeWidth={strokeWidth} />
    </Svg>
  );
}
