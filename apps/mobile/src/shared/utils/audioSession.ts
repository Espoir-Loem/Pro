import { setAudioModeAsync } from "expo-audio";

let ready: Promise<void> | null = null;

/** Sets the playback audio mode once for the whole app, shared by every feed sound. */
export function ensurePlaybackAudioMode(): Promise<void> {
  if (ready === null) ready = setAudioModeAsync({ playsInSilentMode: true }).catch(forget);
  return ready;
}

function forget(): void {
  ready = null;
}
