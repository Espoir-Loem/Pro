import { useState, useRef, useEffect } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent } from "react-native";
import type { Props, Timeline, VideoPlayerLike } from "../types/components/VideoTimeline";

/** Progress bar with seek, like TikTok/Reels. Thin bar glued to the bottom, no time text. */
export function VideoTimeline({ player, style }: Props) {
  const timeline = useTimeline(player);
  return (
    <View className="absolute bottom-0 left-0 right-0" style={style}>
      <Pressable {...trackPressProps(timeline)} className="w-full">
        <Track timeline={timeline} />
      </Pressable>
    </View>
  );
}

function useTimeline(player: VideoPlayerLike | null): Timeline {
  const [displayTime, setDisplayTime] = useState(player?.currentTime ?? 0);
  const [isSeeking, setIsSeeking] = useState(false);
  const seekProgress = useRef(0);
  const trackWidth = useRef(0);
  useTimeSync(player, isSeeking, setDisplayTime);
  const duration = player?.duration ?? 0;
  const shown = isSeeking ? seekProgress.current * duration : displayTime;
  const buffered = player?.bufferedPosition ?? 0;
  return {
    player, duration, isSeeking, seekProgress, trackWidth, setIsSeeking, setDisplayTime,
    progress: ratio(shown, duration),
    buffered: ratio(buffered, duration),
  };
}

/** Polls the player time while it plays, paused by a seek gesture. */
function useTimeSync(
  player: VideoPlayerLike | null,
  isSeeking: boolean,
  setDisplayTime: (value: number) => void,
) {
  useEffect(() => {
    if (!player) return;
    const interval = setInterval(() => {
      if (!isSeeking) setDisplayTime(player.currentTime);
    }, 200);
    return () => clearInterval(interval);
  }, [player, isSeeking, setDisplayTime]);
}

function trackPressProps(timeline: Timeline) {
  return {
    accessibilityRole: "adjustable" as const,
    accessibilityLabel: "Timeline de la vidéo",
    accessibilityValue: { now: Math.round(timeline.progress * 100), min: 0, max: 100 },
    onStartShouldSetResponder: () => true,
    onResponderGrant: () => timeline.setIsSeeking(true),
    onResponderMove: (event: GestureResponderEvent) => moveSeek(timeline, event.nativeEvent.locationX),
    onResponderRelease: (event: GestureResponderEvent) =>
      releaseSeek(timeline, event.nativeEvent.locationX),
    onResponderTerminationRequest: () => false,
    onResponderTerminate: () => timeline.setIsSeeking(false),
    hitSlop: { top: 12, bottom: 0, left: 0, right: 0 },
  };
}

function moveSeek(timeline: Timeline, x: number) {
  timeline.seekProgress.current = ratio(x, timeline.trackWidth.current);
}

function releaseSeek(timeline: Timeline, x: number) {
  moveSeek(timeline, x);
  const time = timeline.seekProgress.current * timeline.duration;
  if (timeline.player) timeline.player.currentTime = time;
  timeline.setIsSeeking(false);
  timeline.setDisplayTime(time);
}

function Track({ timeline }: { timeline: Timeline }) {
  return (
    <View
      onLayout={(event) => (timeline.trackWidth.current = event.nativeEvent.layout.width)}
      className="h-[3px] w-full overflow-hidden bg-white/30"
    >
      <View className="h-full bg-white/40" style={{ width: `${timeline.buffered * 100}%` }} />
      <View
        className="absolute top-0 bottom-0 left-0 bg-white"
        style={{ width: `${timeline.progress * 100}%` }}
      />
    </View>
  );
}

function ratio(value: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, value / total));
}
