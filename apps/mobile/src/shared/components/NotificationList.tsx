import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { AppNotification } from "../types";
import type { Props } from "../types/components/NotificationList";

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
      <UnreadDot read={notification.read} />
      <View className="flex-1 gap-[2px]">
        <Text className="text-[14px] font-bold text-ink">{notification.title}</Text>
        <Text className="text-[12px] leading-[17px] text-muted">{notification.body}</Text>
        <Text className="text-[10px] text-muted">{formatFeedDate(notification.createdAt)}</Text>
      </View>
    </Pressable>
  );
}

function rowProps(notification: AppNotification, onRead: (id: string) => void) {
  const tone = notification.read ? "border-line bg-surface" : "border-accent bg-accent-soft";
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: notification.title,
    accessibilityState: { selected: !notification.read },
    onPress: () => onRead(notification.id),
    className: `flex-row gap-2 rounded-[14px] border p-3 ${tone}`,
  };
}

function UnreadDot({ read }: { read: boolean }) {
  if (read) return null;
  return <View className="mt-[6px] h-2 w-2 rounded-full bg-accent" />;
}

function EmptyNotifications() {
  return (
    <Text className="mt-4 text-[14px] leading-5 text-muted">
      Aucune notification pour le moment.
    </Text>
  );
}
