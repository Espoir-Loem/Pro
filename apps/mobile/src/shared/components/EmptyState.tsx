import { Pressable, Text, View } from "react-native";
import type { EmptyStateAction, EmptyStateProps } from "../types/components/EmptyState";

const tones = {
  dark: { title: "text-white", detail: "text-white/70" },
  light: { title: "text-ink", detail: "text-muted" },
};

/** Centred message of a list with nothing to show, readable on both surfaces. */
export function EmptyState({ title, detail, tone = "light", action }: EmptyStateProps) {
  const palette = tones[tone];
  return (
    <View className="items-center justify-center gap-2 px-8 py-6">
      <Text className={`text-center text-lg font-semibold ${palette.title}`}>{title}</Text>
      {detail ? <Text className={`text-center text-base ${palette.detail}`}>{detail}</Text> : null}
      {action ? <EmptyAction {...action} /> : null}
    </View>
  );
}

function EmptyAction({ label, onPress }: EmptyStateAction) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mt-2 min-h-11 items-center justify-center rounded-full bg-play px-5"
    >
      <Text className="text-base font-bold text-ink">{label}</Text>
    </Pressable>
  );
}
