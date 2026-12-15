import sample from "../../../assets/videos/sample-5s.mp4";

/** Playable source of each video: bundled sample or file filmed in the app. */
export const videoSources: Record<string, number | string> = { v1: sample };

/** Makes a filmed video playable in the feed under its id. */
export function registerVideoSource(id: string, uri: string): void {
  videoSources[id] = uri;
}
