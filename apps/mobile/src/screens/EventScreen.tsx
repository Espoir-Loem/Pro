import { ScrollView, Text } from "react-native";

export function EventScreen() {
  return (
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="px-4 pb-8">
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Event</Text>
      <Text className="mt-4 text-[14px] leading-5 text-muted">
        Aucun événement affiché pour le moment.
      </Text>
    </ScrollView>
  );
}
