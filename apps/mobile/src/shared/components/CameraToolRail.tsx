import { Pressable, Text, View } from "react-native";
import { cameraToolChoices } from "../utils/cameraOptions";
import { colors } from "../utils/theme";
import type { CameraOptionsControls } from "../types/hooks/useCameraOptions";
import type { CameraToolButtonProps, CameraToolRailProps } from "../types/components/CreatePage";
import type { CameraToolKey } from "../types/utils/cameraOptions";
import { AppIcon } from "./AppIcon";

/** Six camera tools stacked on the right, under the flip button. */
export function CameraToolRail({ controls }: CameraToolRailProps) {
  return (
    <View className="items-center gap-2">
      {cameraToolChoices(controls.options).map((choice) => (
        <CameraToolButton
          key={choice.key}
          choice={choice}
          onPress={() => pressTool(choice.key, controls)}
        />
      ))}
    </View>
  );
}

function pressTool(key: CameraToolKey, controls: CameraOptionsControls) {
  if (key === "torch") return controls.toggleTorch();
  if (key === "countdown") return controls.cycleCountdown();
  if (key === "mirror") return controls.toggleMirror();
  if (key === "duration") return controls.cycleDuration();
  if (key === "ratio") return controls.cycleRatio();
  controls.toggleGrid();
}

function CameraToolButton({ choice, onPress }: CameraToolButtonProps) {
  const circle = choice.active ? "border-play bg-play/25" : "border-white/30 bg-black/40";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: choice.active }}
      accessibilityLabel={choice.title}
      onPress={onPress}
      className="w-16 items-center gap-1"
    >
      <View className={`h-11 w-11 items-center justify-center rounded-full border ${circle}`}>
        <AppIcon name={choice.icon} size={20} tintColor={colors.play} />
        {choice.valueLabel ? (
          <View className="absolute -right-1 -top-1 rounded-full bg-play px-1">
            <Text className="text-[9px] font-bold text-ink">{choice.valueLabel}</Text>
          </View>
        ) : null}
      </View>
      <Text numberOfLines={1} className="text-center text-[10px] font-semibold text-play">
        {choice.title}
      </Text>
    </Pressable>
  );
}
