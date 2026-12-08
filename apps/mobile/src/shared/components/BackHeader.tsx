import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { backBarStyle, backButtonProps } from "../utils/backHeader";
import { colors } from "../utils/theme";
import type { Props } from "../types/components/BackHeader";
import { AppIcon } from "./AppIcon";

export function BackHeader({ title, onBack }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="flex-row items-center gap-3 border-b border-line bg-surface px-4 pb-2"
      style={backBarStyle(insets.top)}
    >
      <Pressable {...backButtonProps(onBack)}>
        <AppIcon name="chevron.left" size={20} tintColor={colors.accentInk} />
      </Pressable>
      <Text className="text-[17px] font-extrabold text-ink">{title}</Text>
    </View>
  );
}
