/** Playable feed media: a bundled asset id or a URI. */
export type FeedMediaSource = number | string;

/** Range of feed pages kept loaded around the active page. */
export type FeedWarmWindow = { start: number; end: number };
