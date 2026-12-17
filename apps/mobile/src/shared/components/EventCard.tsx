import { Pressable, Share, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { useCardMinHeight } from "../hooks/useCardMinHeight";
import { placeholderImages } from "../data/placeholderImages";
import {
  attendeeSeeds,
  dateChipLabel,
  eventDateParts,
  eventTint,
  shareMessage,
} from "../utils/eventCard";
import { colors } from "../utils/theme";
import type { DateCardProps, Props, ShareProps } from "../types/components/EventCard";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { HatchSeparator } from "./HatchSeparator";
import { SquircleView } from "./SquircleView";

export function EventCard({ event }: Props) {
  const minHeight = useCardMinHeight();
  return (
    <View>
      <SquircleView
        radius={26}
        fill={eventTint(event.id)}
        stroke={colors.line}
        image={placeholderImages[event.cover]}
        className="px-5 pt-5 pb-4"
        style={{ minHeight }}
      >
        <View className="h-11 flex-row items-center justify-between">
          <TopChip label={dateChipLabel(eventDateParts(event.startsAt))} />
          <ShareButton event={event} />
        </View>
      </SquircleView>
      <HatchSeparator className="w-full" />
      <DateCard event={event} />
    </View>
  );
}

function TopChip({ label }: { label: string }) {
  return (
    <View className="overflow-hidden rounded-full">
      <BlurView intensity={45} tint="default" blurMethod="dimezisBlurView">
        <View className="bg-ink/45 px-3.5 py-2">
          <Text className="text-[15px] font-semibold text-play">{label}</Text>
        </View>
      </BlurView>
    </View>
  );
}

function ShareButton({ event }: ShareProps) {
  return (
    <Pressable {...shareProps(event)}>
      <View className="overflow-hidden rounded-full">
        <BlurView intensity={45} tint="default" blurMethod="dimezisBlurView">
          <View className="h-9 w-9 items-center justify-center bg-ink/45">
            <AppIcon name="square.and.arrow.up" size={16} tintColor={colors.play} />
          </View>
        </BlurView>
      </View>
    </Pressable>
  );
}

function shareProps(event: ShareProps["event"]) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `Partager ${event.title}`,
    onPress: () => void Share.share({ message: shareMessage(event) }),
  };
}

function DateCard({ event }: DateCardProps) {
  return (
    <SquircleView
      radius={16}
      fill={colors.surface}
      stroke={colors.line}
      className="w-full px-4 py-3"
    >
      <View className="flex-row items-stretch gap-3">
        <View className="flex-1 gap-2">
          <Text className="text-[15px] font-bold text-ink" numberOfLines={2}>
            {event.title}
          </Text>
          <BandAuthor event={event} />
        </View>
        <AttendeeStack event={event} />
      </View>
    </SquircleView>
  );
}

function BandAuthor({ event }: DateCardProps) {
  return (
    <View className="flex-row items-center gap-2">
      <Avatar seed={event.host} size={24} />
      <Text className="flex-1 text-xs text-muted" numberOfLines={1}>
        {`${event.host} · ${event.place}`}
      </Text>
    </View>
  );
}

function AttendeeStack({ event }: DateCardProps) {
  const seeds = attendeeSeeds(event, event.attendees);
  if (seeds.length === 0) return null;
  return (
    <View className="flex-row items-center self-center">
      {seeds.map((seed, index) => (
        <View
          key={seed}
          className={index === 0 ? "" : "-ml-4"}
          style={{ zIndex: seeds.length - index }}
        >
          <Avatar seed={seed} size={36} />
        </View>
      ))}
    </View>
  );
}
