import { useMemo } from "react";
import { PanResponder } from "react-native";
import type { GestureResponderEvent, PanResponderGestureState } from "react-native";
import { isLeftSwipe } from "../utils/gesture";

export function useSwipeToProfile(onSwipe: () => void) {
  return useMemo(() => PanResponder.create(swipeConfig(onSwipe)).panHandlers, [onSwipe]);
}

function swipeConfig(onSwipe: () => void) {
  return {
    onMoveShouldSetPanResponder: (
      _event: GestureResponderEvent,
      gesture: PanResponderGestureState,
    ) => isLeftSwipe(gesture.dx, gesture.dy),
    onPanResponderRelease: (_event: GestureResponderEvent, gesture: PanResponderGestureState) =>
      release(gesture, onSwipe),
  };
}

function release(gesture: PanResponderGestureState, onSwipe: () => void) {
  if (gesture.dx < -60) onSwipe();
}
