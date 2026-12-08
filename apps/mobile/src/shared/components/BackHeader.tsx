import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { backPillProps } from "../utils/brandHeader";
import { colors, space } from "../utils/theme";
import type { Props } from "../types/components/BackHeader";
import { AppIcon } from "./AppIcon";

export function BackHeader({ title, onBack }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-row items-center px-4 pb-2" style={{ paddingTop: insets.top + space.md }}>
      <Pressable {...backPillProps(onBack)}>
        <AppIcon name="chevron.left" size={16} tintColor={colors.accentInk} />
        <Text className="text-[13px] font-bold text-ink">{title}</Text>
      </Pressable>
    </View>
  );
}
