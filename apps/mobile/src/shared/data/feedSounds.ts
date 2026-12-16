import deepTechno from "../../../assets/sounds/deep-techno-alejandro-magana.mp3";
import eyesInThePuddle from "../../../assets/sounds/eyes-in-the-puddle-arulo.mp3";
import iDo from "../../../assets/sounds/i-do-michael-ramir.mp3";
import rnb from "../../../assets/sounds/rnb-arulo.mp3";
import type { FeedSound, FeedSoundId } from "../types/utils/feedSound";

/** Free tracks of the Mixkit library (Mixkit Free License), cut to thirty seconds. */
export const feedSounds: Record<FeedSoundId, FeedSound> = {
  rnb: { id: "rnb", title: "RnB", artist: "Arulo", source: rnb },
  eyesInThePuddle: {
    id: "eyesInThePuddle",
    title: "Eyes in the Puddle",
    artist: "Arulo",
    source: eyesInThePuddle,
  },
  iDo: { id: "iDo", title: "I Do!", artist: "Michael Ramir C.", source: iDo },
  deepTechno: {
    id: "deepTechno",
    title: "Deep Techno",
    artist: "Alejandro Magaña",
    source: deepTechno,
  },
};

/** Sound played over each sample video, which has no audio track of its own. */
export const videoSounds: Partial<Record<string, FeedSoundId>> = {
  v2: "rnb",
  v5: "deepTechno",
  v6: "eyesInThePuddle",
  v7: "iDo",
  v8: "deepTechno",
  v9: "rnb",
};

/** Sound chosen in the create page for each filmed video, by video id. */
export const recordedSounds: Partial<Record<string, FeedSoundId>> = {};

/** Keeps the sound chosen at creation with the video it was filmed with. */
export function registerVideoSound(id: string, soundId: FeedSoundId): void {
  recordedSounds[id] = soundId;
}
