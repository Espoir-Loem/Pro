import { Pressable } from "react-native";
import { colors } from "../utils/theme";
import type { RoundButtonProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

/** Round button floating over a photo or the viewfinder. */
export function RoundButton({ label, icon, onPress }: RoundButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      className="h-11 w-11 items-center justify-center rounded-full bg-black/40"
    >
      <AppIcon name={icon} size={20} tintColor={colors.play} />
    </Pressable>
  );
}
