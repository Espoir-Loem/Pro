import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useLayoutSize } from "../hooks/useLayoutSize";
import { squircleLayer } from "../utils/squirclePath";
import type { Props } from "../types/components/SquircleView";

/** Box with iOS continuous corners on every platform, drawn in SVG behind its content. */
export function SquircleView({ className = "", style, children, ...spec }: Props) {
  const { size, onLayout } = useLayoutSize();
  const layer = squircleLayer(size, spec);
  return (
    <View onLayout={onLayout} className={className} style={[style, layer.fallback]}>
      <View
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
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
        </Svg>
      </View>
      {children}
    </View>
  );
}
