import { feedSounds, recordedSounds, videoSounds } from "../data/feedSounds";
import type { FeedSound, FeedSoundId, ViewableToken } from "../types/utils/feedSound";

/** Name of the sound chosen for the next video, "Original" when none. */
export function soundLabel(id: FeedSoundId | null): string {
  return id === null ? "Original" : feedSounds[id].title;
}

/** Label of the sound picker on the camera: an explicit call to choose, then the chosen name. */
export function soundPickLabel(id: FeedSoundId | null): string {
  return id === null ? "Ajouter un son" : feedSounds[id].title;
}

/** Sound laid over a video, the one chosen at creation first, null when it plays its own audio. */
export function soundOf(videoId: string): FeedSound | null {
  const id = recordedSounds[videoId] ?? videoSounds[videoId];
  return id === undefined ? null : feedSounds[id];
}

/** Line shown under the caption, as the sound ticker of TikTok. */
export function soundLine(sound: FeedSound | null, author: string): string {
  if (sound === null) return `Son original · ${author}`;
  return `${sound.title} · ${sound.artist}`;
}

/** Key of the page that fills the screen, the one allowed to play. */
export function visibleKey(tokens: readonly ViewableToken[]): string | null {
  return tokens.find((token) => token.isViewable)?.key ?? null;
}
