import { LinearGradient } from "expo-linear-gradient";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { placeholderImages } from "../data/placeholderImages";
import { useAttendance } from "../hooks/useAttendance";
import { attendeeLabel, eventDateParts } from "../utils/eventCard";
import { colors, scrim } from "../utils/theme";
import type { EventDateParts } from "../types/utils/eventCard";
import type { EventCoverProps, EventFooterProps, Props } from "../types/components/EventCard";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function EventCard({ event }: Props) {
  const attendance = useAttendance(event.attendees);
  return (
    <View className="overflow-hidden rounded-[24px] border border-line bg-surface" style={squircle}>
      <EventCover event={event} date={eventDateParts(event.startsAt)} />
      <TicketEdge />
      <EventFooter event={event} attendance={attendance} />
    </View>
  );
}

function EventCover({ event, date }: EventCoverProps) {
  return (
    <View className="h-[300px] justify-between overflow-hidden p-4">
      <Image
        source={placeholderImages[event.cover]}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <LinearGradient colors={scrim.photo} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View className="flex-row items-start justify-between">
        <DateBadge date={date} />
        <Text className="overflow-hidden rounded-full bg-ink/55 px-3 py-1.5 text-sm font-bold text-play">
          {event.trade}
        </Text>
      </View>
      <View className="gap-1">
        <Text className="text-sm font-semibold text-play/85">{`${date.weekday} · ${date.time}`}</Text>
        <Text className="text-[26px] leading-8 font-extrabold text-play">{event.title}</Text>
        <Text className="text-base text-play/85">Organisé par {event.host}</Text>
      </View>
    </View>
  );
}

function DateBadge({ date }: { date: EventDateParts }) {
  return (
    <SquircleView radius={16} fill={colors.surface} className="min-w-[60px] items-center px-3 py-2">
      <Text className="text-xs font-extrabold tracking-[1px] text-warm">{date.month}</Text>
      <Text className="text-[28px] leading-8 font-extrabold text-ink">{date.day}</Text>
    </SquircleView>
  );
}

function TicketEdge() {
  return (
    <View className="h-5 justify-center" importantForAccessibility="no-hide-descendants">
      <View className="mx-5 border-t border-dashed border-line" />
      <View className="absolute -left-2.5 h-5 w-5 rounded-full border border-line bg-canvas" />
      <View className="absolute -right-2.5 h-5 w-5 rounded-full border border-line bg-canvas" />
    </View>
  );
}

function EventFooter({ event, attendance }: EventFooterProps) {
  return (
    <View className="flex-row items-center gap-3 bg-surface px-4 pt-1 pb-4">
      <View className="flex-1 gap-0.5">
        <View className="flex-row items-center gap-1.5">
          <AppIcon name="mappin" size={15} tintColor={colors.ink} />
          <Text className="text-base font-bold text-ink">{event.place}</Text>
        </View>
        <Text className="text-sm text-muted">{attendeeLabel(attendance.count)}</Text>
      </View>
      <AttendButton attendance={attendance} />
    </View>
  );
}

function AttendButton({ attendance }: { attendance: EventFooterProps["attendance"] }) {
  return (
    <Pressable {...attendProps(attendance.going, attendance.toggle)}>
      <Text
        className={`text-base font-bold ${attendance.going ? "text-accent-ink" : "text-surface"}`}
      >
        {attendance.going ? "Inscrit" : "Je participe"}
      </Text>
    </Pressable>
  );
}

function attendProps(going: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { selected: going },
    onPress,
    className: `h-11 justify-center rounded-full px-5 ${going ? "bg-accent-soft" : "bg-accent"}`,
  };
}
