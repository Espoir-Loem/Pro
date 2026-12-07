import { ScrollView, Text } from "react-native";

export function NotificationScreen() {
  return (
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="px-4 pb-8">
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Notifications</Text>
      <Text className="mt-4 text-[14px] leading-5 text-muted">
        Aucune notification pour le moment.
      </Text>
    </ScrollView>
  );
}
