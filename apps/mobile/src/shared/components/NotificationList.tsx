import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { AppNotification } from "../types";
import type { Props } from "../types/components/NotificationList";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function NotificationList({ notifications, onRead }: Props) {
  if (notifications.length === 0) return <EmptyNotifications />;
  return (
    <View className="mt-3 gap-2">
      {notifications.map((notification) => (
        <NotificationRow key={notification.id} notification={notification} onRead={onRead} />
      ))}
    </View>
  );
}

function NotificationRow({
  notification,
  onRead,
}: {
  notification: AppNotification;
  onRead: (id: string) => void;
}) {
  return (
    <Pressable {...rowProps(notification, onRead)}>
      <SquircleView radius={14} {...rowTone(notification.read)} className="flex-row gap-2 p-3">
        <UnreadDot read={notification.read} />
        <View className="flex-1 gap-[2px]">
          <Text className="text-base font-bold text-ink">{notification.title}</Text>
          <Text className="text-sm text-muted">{notification.body}</Text>
          <Text className="text-xs text-muted">{formatFeedDate(notification.createdAt)}</Text>
        </View>
      </SquircleView>
    </Pressable>
  );
}

function rowProps(notification: AppNotification, onRead: (id: string) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: notification.title,
    accessibilityState: { selected: !notification.read },
    onPress: () => onRead(notification.id),
  };
}

function rowTone(read: boolean) {
  if (read) return { fill: colors.surface, stroke: colors.line };
  return { fill: colors.accentSoft, stroke: colors.accent };
}

function UnreadDot({ read }: { read: boolean }) {
  if (read) return null;
  return <View className="mt-[6px] h-2 w-2 rounded-full bg-accent" />;
}

function EmptyNotifications() {
  return <Text className="mt-4 text-base text-muted">Aucune notification pour le moment.</Text>;
}
