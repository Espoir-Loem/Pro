import barber from "../../../assets/videos/barbier.mp4";
import cooking from "../../../assets/videos/cuisine.mp4";
import motorbike from "../../../assets/videos/mecanique-moto.mp4";
import workshop from "../../../assets/videos/menuiserie-atelier.mp4";
import saw from "../../../assets/videos/menuiserie-scie.mp4";
import painting from "../../../assets/videos/peinture.mp4";
import sample from "../../../assets/videos/sample-5s.mp4";

/** Playable source of each video: vertical Mixkit clip, bundled sample or file filmed in the app. */
export const videoSources: Record<string, number | string> = {
  v1: sample,
  v2: saw,
  v5: workshop,
  v6: barber,
  v7: cooking,
  v8: motorbike,
  v9: painting,
};

/** Makes a filmed video playable in the feed under its id. */
export function registerVideoSource(id: string, uri: string): void {
  videoSources[id] = uri;
}
