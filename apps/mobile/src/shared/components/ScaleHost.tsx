import { View } from "react-native";
import Animated from "react-native-reanimated";
import { useScaledStyle } from "../hooks/useScaledStyle";
import type { ScaleHostProps } from "../types/components/ScaleHost";

/** Wraps the app content so it steps back behind an active sheet, as on iOS. */
export function ScaleHost({ scaled, className = "", children }: ScaleHostProps) {
  const style = useScaledStyle(scaled);
  return (
    <Animated.View className={className} style={style}>
      <View className="flex-1">{children}</View>
    </Animated.View>
  );
}
