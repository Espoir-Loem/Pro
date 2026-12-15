import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { squircleLayer } from "../utils/squirclePath";
import { SquircleGlow } from "./SquircleGlow";
import type { Props } from "../types/components/SquircleView";

/** Own stacking context, so the layer below can sit behind every child, even an SVG. */
const stackRoot = { zIndex: 0 } as const;

const behindContent = { zIndex: -1 } as const;

/** Box with iOS continuous corners on every platform, drawn in SVG behind its content. */
export function SquircleView({ className = "", style, children, glow, ...spec }: Props) {
  const { size, onLayout } = useLayoutSize();
  const layer = squircleLayer(size, spec);
  return (
    <View onLayout={onLayout} className={className} style={[stackRoot, style, layer.fallback]}>
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, behindContent]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Svg width={size.width} height={size.height}>
          <Path
            d={layer.path}
            fill={spec.fill}
            stroke={spec.stroke ?? "none"}
            strokeWidth={layer.strokeWidth}
          />
          {glow && layer.path ? <SquircleGlow glow={glow} path={layer.path} size={size} /> : null}
        </Svg>
      </View>
      {children}
    </View>
  );
}
