import { Text } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";

export function NotificationScreen() {
  return (
    <ScreenScroll>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Notifications</Text>
      <Text className="mt-4 text-[14px] leading-5 text-muted">
        Aucune notification pour le moment.
      </Text>
    </ScreenScroll>
  );
}
