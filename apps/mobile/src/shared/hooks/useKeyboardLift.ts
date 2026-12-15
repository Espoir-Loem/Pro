import { useEffect } from "react";
import { Keyboard, Platform } from "react-native";
import type { KeyboardEvent } from "react-native";
import { useSharedValue, withTiming } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { keyboardDuration, keyboardEvents, keyboardLift } from "../utils/keyboard";

/** Height to keep free under a field so that the keyboard never covers it. */
export function useKeyboardLift(inset: number): SharedValue<number> {
  const lift = useSharedValue(0);
  useEffect(() => listen(lift, inset), [lift, inset]);
  return lift;
}

function listen(lift: SharedValue<number>, inset: number) {
  const events = keyboardEvents(Platform.OS);
  const shown = Keyboard.addListener(events.show, mover(lift, inset, true));
  const hidden = Keyboard.addListener(events.hide, mover(lift, inset, false));
  return () => [shown, hidden].forEach((subscription) => subscription.remove());
}

function mover(lift: SharedValue<number>, inset: number, open: boolean) {
  return (event: KeyboardEvent) => {
    const height = open ? event.endCoordinates.height : 0;
    const duration = keyboardDuration(event.duration);
    lift.value = withTiming(keyboardLift(height, inset), { duration });
  };
}
