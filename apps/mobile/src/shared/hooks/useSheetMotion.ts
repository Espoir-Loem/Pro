import { useCallback, useEffect, useState } from "react";
import { useWindowDimensions } from "react-native";
import { useSharedValue, withSpring } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import { sheetSpring } from "../utils/sheetMotion";
import type { SetMounted, SheetMotion, SheetMotionValues } from "../types/hooks/useSheetMotion";

/** Keeps the sheet mounted while it animates in and out, driven by a single offset value. */
export function useSheetMotion(visible: boolean): SheetMotion {
  const { height } = useWindowDimensions();
  const offset = useSharedValue(height);
  const closing = useSharedValue(false);
  const [mounted, setMounted] = useState(visible);
  const unmount = useCallback(() => setMounted(false), []);
  usePresence(visible, { offset, closing, height }, setMounted, unmount);
  return { offset, closing, height, mounted, unmount };
}

function usePresence(
  visible: boolean,
  values: SheetMotionValues,
  setMounted: SetMounted,
  unmount: () => void,
) {
  useEffect(() => follow(visible, values, setMounted, unmount), [visible]);
}

function follow(
  visible: boolean,
  values: SheetMotionValues,
  setMounted: SetMounted,
  unmount: () => void,
) {
  if (visible) return present(values, setMounted);
  if (!values.closing.value) dismiss(values, unmount);
}

function present(values: SheetMotionValues, setMounted: SetMounted) {
  setMounted(true);
  values.closing.value = false;
  values.offset.value = values.height;
  values.offset.value = withSpring(0, sheetSpring);
}

/** Slides the sheet out, seeded with the release velocity, then unmounts it. */
export function dismiss(values: SheetMotionValues, unmount: () => void, velocity = 0) {
  "worklet";
  values.closing.value = true;
  values.offset.value = withSpring(values.height, { ...sheetSpring, velocity }, (finished) => {
    if (finished) scheduleOnRN(unmount);
  });
}
