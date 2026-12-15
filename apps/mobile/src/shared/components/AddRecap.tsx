import { Pressable, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { publisherLine } from "../utils/addFlow";
import { colors } from "../utils/theme";
import type { AddRecapProps, AddRecapRowProps } from "../types/components/AddFlow";
import { AppIcon } from "./AppIcon";

export function AddRecap({ items, accountName, onEdit }: AddRecapProps) {
  return (
    <View className="gap-5">
      <View className="gap-1">
        <Text className="text-2xl font-extrabold text-ink">Vérifiez avant de publier</Text>
        <Text className="text-base text-muted">{publisherLine(accountName)}</Text>
      </View>
      <View className="overflow-hidden rounded-[18px] border border-line" style={squircle}>
        {items.map((item) => (
          <AddRecapRow key={item.label} item={item} onEdit={onEdit} />
        ))}
      </View>
    </View>
  );
}

function AddRecapRow({ item, onEdit }: AddRecapRowProps) {
  return (
    <Pressable {...rowProps(item.label, () => onEdit(item.step))}>
      <View className="flex-1 gap-1">
        <Text className="text-sm font-semibold text-muted">{item.label}</Text>
        <Text className="text-base text-ink" numberOfLines={4}>
          {item.value}
        </Text>
      </View>
      <AppIcon name="pencil" size={16} tintColor={colors.accentInk} />
    </Pressable>
  );
}

function rowProps(label: string, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `Modifier ${label}`,
    onPress,
    className: "flex-row items-start gap-3 border-b border-line bg-surface px-4 py-3.5",
  };
}
