import { Text, View } from "react-native";
import { EventCard } from "../shared/components/EventCard";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { useApp } from "../shared/hooks/useApp";

export function EventScreen() {
  const { events } = useApp().events;
  return (
    <ScreenScroll>
      <Text className="mt-3 text-3xl font-extrabold text-ink">Event</Text>
      <Text className="mt-1 text-base text-muted">
        Les rendez-vous professionnels près de vous.
      </Text>
      <View className="mt-4 gap-5">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </View>
    </ScreenScroll>
  );
}
