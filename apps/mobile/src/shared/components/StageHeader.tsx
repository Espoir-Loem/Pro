import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import type { StageActionProps, StageHeaderProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";

/** Top of a white create screen: way back, title, and the pill that ends the screen. */
export function StageHeader({ title, icon, onBack, action }: StageHeaderProps) {
  return (
    <View className="h-14 flex-row items-center justify-between border-b border-line px-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={icon === "xmark" ? "Fermer" : "Retour"}
        onPress={onBack}
        hitSlop={8}
        className="h-11 w-11 items-center justify-center"
      >
        <AppIcon name={icon} size={20} tintColor={colors.ink} />
      </Pressable>
      <Text className="flex-1 px-2 text-lg font-bold text-ink" numberOfLines={1}>
        {title}
      </Text>
      {action ? <StageActionPill action={action} /> : null}
    </View>
  );
}

function StageActionPill({ action }: StageActionProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !action.enabled }}
      disabled={!action.enabled}
      onPress={action.onPress}
      className={`rounded-full px-4 py-2 ${action.enabled ? "bg-accent" : "bg-line"}`}
    >
      <Text className={`text-sm font-bold ${action.enabled ? "text-surface" : "text-muted"}`}>
        {action.label}
      </Text>
    </Pressable>
  );
}
