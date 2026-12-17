import { useState } from "react";
import { useSoundPreview } from "./useSoundPreview";
import type { FeedSoundId } from "../types/utils/feedSound";

/** Levels of the two sounds heard on the review: the clip's own and the chosen one. */
export function useReviewMix(sound: FeedSoundId | null) {
  const [video, setVideo] = useState(100);
  const [chosen, setChosen] = useState(100);
  useSoundPreview(sound, chosen / 100);
  return { video, chosen, setVideo, setChosen };
}
