import { Pressable, Text, View } from "react-native";
import { NotificationList } from "../shared/components/NotificationList";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import type { ScreenProps } from "../shared/types/screenRegistry";

export function NotificationScreen({ social }: ScreenProps) {
  const unread = social.unreadNotifications;
  return (
    <ScreenScroll>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Notifications</Text>
      <NotificationHeader unread={unread} onReadAll={social.markAllNotificationsRead} />
      <NotificationList notifications={social.notifications} onRead={social.markNotificationRead} />
    </ScreenScroll>
  );
}

function NotificationHeader({ unread, onReadAll }: { unread: number; onReadAll: () => void }) {
  return (
    <View className="mt-1 flex-row items-center justify-between">
      <Text className="text-[13px] text-muted">
        {unread} non lue{unread === 1 ? "" : "s"}
      </Text>
      {unread > 0 ? <ReadAllButton onPress={onReadAll} /> : null}
    </View>
  );
}

function ReadAllButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <Text className="text-[12px] font-bold text-accent-ink">Tout marquer comme lu</Text>
    </Pressable>
  );
}
