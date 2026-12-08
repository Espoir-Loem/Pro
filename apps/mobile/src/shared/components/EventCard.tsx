import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { Props } from "../types/components/EventCard";

export function EventCard({ event }: Props) {
  return (
    <View className="gap-1 rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[11px] font-extrabold tracking-[0.6px] text-accent-ink uppercase">
        {formatFeedDate(event.startsAt)}
      </Text>
      <Text className="text-[15px] font-extrabold text-ink">{event.title}</Text>
      <Text className="text-[12px] text-muted">
        {event.host} · {event.place}
      </Text>
      <Text className="self-start rounded-full bg-accent-soft px-2 py-1 text-[11px] font-bold text-accent-ink">
        {event.trade}
      </Text>
    </View>
  );
}
