import { useState, useRef, useEffect } from "react";
import { Pressable, View } from "react-native";
import type { AccessibilityActionEvent, GestureResponderEvent } from "react-native";
import type {
  Props,
  SeekCallbacks,
  Timeline,
  VideoPlayerLike,
} from "../types/components/VideoTimeline";

const seekThrottleMs = 50;
const seekStepSeconds = 5;

/** Progress bar with YouTube-like control: drag to scrub the video continuously,
 *  it pauses while you drag and resumes after. Thin bar glued to the bottom. */
export function VideoTimeline({ player, style, onSeekStart, onSeekEnd }: Props) {
  const timeline = useTimeline(player, { onSeekStart, onSeekEnd });
  return (
    <View className="absolute bottom-0 left-0 right-0" style={style}>
      <Pressable {...trackPressProps(timeline)} className="w-full pt-4">
        <Track timeline={timeline} />
      </Pressable>
    </View>
  );
}

function useTimeline(player: VideoPlayerLike | null, callbacks: SeekCallbacks): Timeline {
  const [displayTime, setDisplayTime] = useState(player?.currentTime ?? 0);
  const [isSeeking, setIsSeeking] = useState(false);
  const seekProgress = useRef(0);
  const trackWidth = useRef(0);
  const lastSeek = useRef(0);
  const wasPlaying = useRef(false);
  const engaged = useRef(false);
  useTimeSync(player, isSeeking, setDisplayTime);
  const duration = player?.duration ?? 0;
  const shown = isSeeking ? seekProgress.current * duration : displayTime;
  const buffered = player?.bufferedPosition ?? 0;
  return {
    player, duration, isSeeking, seekProgress, trackWidth, lastSeek, wasPlaying, engaged,
    ...callbacks,
    setIsSeeking, setDisplayTime,
    progress: ratio(shown, duration),
    buffered: ratio(buffered, duration),
  };
}

/** Polls the player time while it plays, frozen during a seek gesture. */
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
    accessibilityActions: [{ name: "increment" as const }, { name: "decrement" as const }],
    onAccessibilityAction: (event: AccessibilityActionEvent) =>
      stepSeek(timeline, event.nativeEvent.actionName),
    onStartShouldSetResponder: () => true,
    onResponderGrant: () => timeline.setIsSeeking(true),
    onResponderMove: (event: GestureResponderEvent) => moveSeek(timeline, event.nativeEvent.locationX),
    onResponderRelease: (event: GestureResponderEvent) =>
      releaseSeek(timeline, event.nativeEvent.locationX),
    onResponderTerminationRequest: () => false,
    onResponderTerminate: () => cancelSeek(timeline),
    hitSlop: { top: 12, bottom: 0, left: 0, right: 0 },
  };
}

/** Follow the finger: pause on the first real drag, then seek continuously, throttled. */
function moveSeek(timeline: Timeline, x: number) {
  engage(timeline);
  timeline.seekProgress.current = ratio(x, timeline.trackWidth.current);
  const now = Date.now();
  if (now - timeline.lastSeek.current < seekThrottleMs) return;
  timeline.lastSeek.current = now;
  scrubTo(timeline);
}

/** First drag movement: pause the video and its sound, remembering to resume them. */
function engage(timeline: Timeline) {
  if (timeline.engaged.current) return;
  timeline.engaged.current = true;
  timeline.onSeekStart?.();
  if (!timeline.player?.playing) return;
  timeline.wasPlaying.current = true;
  timeline.player.pause();
}

function scrubTo(timeline: Timeline) {
  if (timeline.player) timeline.player.currentTime = timeline.seekProgress.current * timeline.duration;
}

/** Drop the timeline: land on the exact position, then resume if it was playing. */
function releaseSeek(timeline: Timeline, x: number) {
  timeline.seekProgress.current = ratio(x, timeline.trackWidth.current);
  finishSeek(timeline);
  resumeIfWasPlaying(timeline);
}

function finishSeek(timeline: Timeline) {
  scrubTo(timeline);
  timeline.setIsSeeking(false);
  timeline.setDisplayTime(timeline.seekProgress.current * timeline.duration);
  disengage(timeline);
}

function disengage(timeline: Timeline) {
  if (!timeline.engaged.current) return;
  timeline.engaged.current = false;
  timeline.onSeekEnd?.();
}

function resumeIfWasPlaying(timeline: Timeline) {
  if (!timeline.wasPlaying.current || !timeline.player) return;
  timeline.player.play();
  timeline.wasPlaying.current = false;
}

/** Gesture taken away: settle where the scrub is, without resuming playback. */
function cancelSeek(timeline: Timeline) {
  finishSeek(timeline);
  timeline.wasPlaying.current = false;
}

/** VoiceOver/TalkBack: jump a few seconds forward or backward. */
function stepSeek(timeline: Timeline, action: string) {
  const direction = action === "increment" ? 1 : -1;
  const current = timeline.player?.currentTime ?? 0;
  const time = clampTime(current + direction * seekStepSeconds, timeline.duration);
  if (timeline.player) timeline.player.currentTime = time;
  timeline.setDisplayTime(time);
}

function clampTime(value: number, duration: number): number {
  return Math.min(duration, Math.max(0, value));
}

function Track({ timeline }: { timeline: Timeline }) {
  return (
    <View
      onLayout={(event) => (timeline.trackWidth.current = event.nativeEvent.layout.width)}
      className="relative h-[3px] w-full"
    >
      <View className="absolute top-0 right-0 bottom-0 left-0 overflow-hidden bg-white/30">
        <View className="h-full bg-white/40" style={{ width: `${timeline.buffered * 100}%` }} />
        <View
          className="absolute top-0 bottom-0 left-0 bg-white"
          style={{ width: `${timeline.progress * 100}%` }}
        />
      </View>
      <Thumb progress={timeline.progress} seeking={timeline.isSeeking} />
    </View>
  );
}

/** Round handle following the position, enlarged while dragged, kept inside the edges. */
function Thumb({ progress, seeking }: { progress: number; seeking: boolean }) {
  const scale = seeking ? 1.4 : 1;
  return (
    <View
      className="absolute h-3 w-3 rounded-full bg-white"
      style={{
        left: `${progress * 100}%`,
        top: -4.5,
        marginLeft: thumbOffset(progress),
        transform: [{ scale }],
      }}
    />
  );
}

function thumbOffset(progress: number): number {
  if (progress <= 0) return 0;
  if (progress >= 1) return -12;
  return -6;
}

function ratio(value: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(1, Math.max(0, value / total));
}
