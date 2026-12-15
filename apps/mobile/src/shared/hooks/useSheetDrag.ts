import { useMemo } from "react";
import { useSharedValue, withSpring } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { sheetDragOffset, sheetReleaseSpring, shouldDismissSheet } from "../utils/sheetMotion";
import { dismiss } from "./useSheetMotion";
import type {
  SheetDragConfig,
  SheetMotion,
  SheetReleaseTarget,
} from "../types/hooks/useSheetMotion";

const activationOffset: [number, number] = [-8, 8];

/** Pan configuration that tracks the finger 1:1, then hands off to a spring on release. */
export function useSheetDrag(motion: SheetMotion, onClose: () => void): SheetDragConfig {
  const start = useSharedValue(0);
  const { offset, closing, height, unmount } = motion;
  return useMemo(
    () => dragConfig(start, { offset, closing, height, unmount, onClose }),
    [start, offset, closing, height, unmount, onClose],
  );
}

function dragConfig(start: SharedValue<number>, target: SheetReleaseTarget): SheetDragConfig {
  return {
    activeOffsetY: activationOffset,
    onActivate: grab(start, target),
    onUpdate: follow(start, target),
    onDeactivate: settle(target),
  };
}

function settle(target: SheetReleaseTarget) {
  return (event: { velocityY: number }) => {
    "worklet";
    release(target, event.velocityY);
  };
}

function grab(start: SharedValue<number>, target: SheetReleaseTarget) {
  return () => {
    "worklet";
    start.value = target.offset.value;
  };
}

function follow(start: SharedValue<number>, target: SheetReleaseTarget) {
  return (event: { translationY: number }) => {
    "worklet";
    track(target, start.value + event.translationY);
  };
}

function track(target: SheetReleaseTarget, translation: number) {
  "worklet";
  if (target.closing.value) return;
  target.offset.value = sheetDragOffset(translation);
}

function release(target: SheetReleaseTarget, velocity: number) {
  "worklet";
  if (target.closing.value) return;
  if (!shouldDismissSheet(target.offset.value, velocity, target.height)) {
    target.offset.value = withSpring(0, { ...sheetReleaseSpring, velocity });
    return;
  }
  dismiss(target, target.unmount, velocity);
  scheduleOnRN(target.onClose);
}
