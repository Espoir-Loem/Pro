import type { BufferOptions, VideoSource } from "expo-video";
import type { FeedMediaSource, FeedWarmWindow } from "../types/utils/feedPlayback";

/** Pages kept loaded on each side of the active one: enough to start the next swipe instantly. */
export const feedWarmRadius = 1;

/** Buffer bounds of a feed player: a few seconds ahead, never a whole long video. */
export const feedBufferOptions: BufferOptions = {
  preferredForwardBufferDuration: 4,
  waitsToMinimizeStalling: true,
  minBufferForPlayback: 1,
  maxBufferBytes: 8 * 1024 * 1024,
  prioritizeTimeOverSizeThreshold: true,
};

const emptyWindow: FeedWarmWindow = { start: 0, end: -1 };

/** Pages to keep loaded around the active page, clamped to the feed. */
export function warmWindow(activeIndex: number, count: number): FeedWarmWindow {
  if (count <= 0) return emptyWindow;
  const active = Math.min(count - 1, Math.max(0, activeIndex));
  return {
    start: Math.max(0, active - feedWarmRadius),
    end: Math.min(count - 1, active + feedWarmRadius),
  };
}

/** Whether a page sits in the warm window and keeps its media loaded. */
export function isWarm(index: number, window: FeedWarmWindow): boolean {
  return index >= window.start && index <= window.end;
}

/** Source of a feed video: remote URIs go through the native cache, local media stays as is. */
export function feedVideoSource(source: FeedMediaSource | null | undefined): VideoSource {
  if (source === null || source === undefined) return null;
  if (typeof source === "number") return source;
  return isRemoteSource(source) ? { uri: source, useCaching: true } : source;
}

function isRemoteSource(uri: string): boolean {
  return uri.startsWith("http://") || uri.startsWith("https://");
}
