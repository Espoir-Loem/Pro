export const timelineIdleHeight = 1.7;
export const timelineSeekHeight = 4;
export const timelineBubbleWidth = 84;

/** Height of the timeline: a thin presence line at rest, a readable track while seeking. */
export function timelineHeight(seeking: boolean): number {
  return seeking ? timelineSeekHeight : timelineIdleHeight;
}

/** Left offset of the playhead marker, kept fully inside the track at both ends. */
export function markerOffset(progress: number, width = 2): number {
  if (progress <= 0) return 0;
  if (progress >= 1) return -width;
  return -width / 2;
}

/** Center of the time bubble on the finger, clamped so it never leaves the track. */
export function bubbleLeft(progress: number, trackWidth: number): number {
  const half = timelineBubbleWidth / 2;
  if (trackWidth <= timelineBubbleWidth) return trackWidth / 2;
  return Math.min(trackWidth - half, Math.max(half, progress * trackWidth));
}
