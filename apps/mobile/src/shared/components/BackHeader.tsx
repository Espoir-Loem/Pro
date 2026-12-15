import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { backPillProps } from "../utils/brandHeader";
import { headerZIndex } from "../utils/headerLayout";
import { colors, space } from "../utils/theme";
import type { Props } from "../types/components/BackHeader";
import { AppIcon } from "./AppIcon";

export function BackHeader({ title, onBack }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="absolute top-0 right-0 left-0 flex-row items-center px-4 pb-2"
      style={{ paddingTop: insets.top + space.md, zIndex: headerZIndex }}
    >
      <Pressable {...backPillProps(onBack)}>
        <AppIcon name="chevron.left" size={20} tintColor={colors.accentInk} />
        <Text className="text-base font-bold text-ink">{title}</Text>
      </Pressable>
    </View>
  );
}
