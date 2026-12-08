import { Text } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";

export function EventScreen() {
  return (
    <ScreenScroll>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Event</Text>
      <Text className="mt-4 text-[14px] leading-5 text-muted">
        Aucun événement affiché pour le moment.
      </Text>
    </ScreenScroll>
  );
}
