import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { formatClipTime, minClipLength } from "../utils/videoEdit";
import type {
  HandleSide,
  TrimBarProps,
  TrimHandleGestureProps,
  TrimHandleProps,
} from "../types/components/CreatePage";

/** Two-handle range over the clip: the kept part stays filled between the handles. */
export function TrimBar({ duration, trim, onChange }: TrimBarProps) {
  const [width, setWidth] = useState(0);
  const start = useSharedValue(trim.start);
  const end = useSharedValue(trim.end ?? duration);
  useEffect(() => {
    start.value = trim.start;
    end.value = trim.end ?? duration;
  }, [duration, end, start, trim]);
  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const settle = (startValue: number, endValue: number) => {
    onChange({ start: startValue, end: endValue >= duration ? null : endValue });
  };
  const range = { width, duration, start, end };
  const initials = { start: trim.start, end: trim.end ?? duration };
  return (
    <View className="gap-1">
      <TrimLabels trim={trim} duration={duration} />
      <View onLayout={onLayout} className="h-9 justify-center">
        <Track start={start} end={end} duration={duration} />
        <Handle {...range} side="start" initial={initials.start} onSettled={settle} />
        <Handle {...range} side="end" initial={initials.end} onSettled={settle} />
      </View>
    </View>
  );
}

function TrimLabels({ trim, duration }: Pick<TrimBarProps, "trim" | "duration">) {
  return (
    <View className="flex-row justify-between">
      <Text className="text-xs text-play">{formatClipTime(trim.start)}</Text>
      <Text className="text-xs text-play">{formatClipTime(trim.end ?? duration)}</Text>
    </View>
  );
}

function Track({
  start,
  end,
  duration,
}: Omit<TrimHandleProps, "side" | "width" | "initial" | "onSettled">) {
  const style = useAnimatedStyle(() => ({
    left: `${fractionOf(start.value, duration)}%`,
    width: `${fractionOf(end.value - start.value, duration)}%`,
  }));
  return (
    <View className="h-1 rounded-full bg-play/30">
      <Animated.View style={style} className="h-1 rounded-full bg-play" />
    </View>
  );
}

function Handle({ side, initial, width, duration, start, end, onSettled }: TrimHandleProps) {
  const position = useSharedValue(initial);
  useAnimatedReaction(
    () => (side === "start" ? start.value : end.value),
    (value) => {
      position.value = value;
    },
  );
  const gesture = useHandleGesture({ side, width, duration, start, end, position, onSettled });
  const style = useAnimatedStyle(() => ({
    left: `${fractionOf(position.value, duration)}%`,
  }));
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={style}
        className="-ml-2.5 h-9 w-5 items-center justify-center rounded-full bg-play"
      >
        <View className="h-5 w-1 rounded-full bg-ink" />
      </Animated.View>
    </GestureDetector>
  );
}

function useHandleGesture({
  side,
  width,
  duration,
  start,
  end,
  position,
  onSettled,
}: TrimHandleGestureProps) {
  return Gesture.Pan()
    .onChange((event) => {
      const delta = width > 0 ? (event.changeX / width) * duration : 0;
      position.value = clampHandle(position.value + delta, side, start, end, duration);
    })
    .onEnd(() => {
      if (side === "start") start.value = position.value;
      else end.value = position.value;
      runOnJS(onSettled)(start.value, end.value);
    });
}

function fractionOf(value: number, duration: number): number {
  "worklet";
  return (Math.max(0, value) / Math.max(duration, minClipLength)) * 100;
}

function clampHandle(
  value: number,
  side: HandleSide,
  start: SharedValue<number>,
  end: SharedValue<number>,
  duration: number,
): number {
  "worklet";
  if (side === "start") return Math.min(Math.max(value, 0), end.value - minClipLength);
  return Math.max(Math.min(value, duration), start.value + minClipLength);
}
