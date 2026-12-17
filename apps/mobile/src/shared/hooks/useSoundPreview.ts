import { useEffect, useState } from "react";
import { useAudioPlayer } from "expo-audio";
import { feedSounds } from "../data/feedSounds";
import { playExclusive, releaseAudio } from "../utils/audioFocus";
import type { FeedSoundId } from "../types/utils/feedSound";
import { AppState, AppStateStatus } from "react-native";

type AppStateValue = "active" | "background" | "inactive" | "extension" | "unknown";

/** Plays the chosen sound over the preview, at the given level, looping, and stops with the page. */
export function useSoundPreview(sound: FeedSoundId | null, volume = 1): void {
  const source = sound === null ? undefined : feedSounds[sound].source;
  const player = useAudioPlayer(source);
  const [appState, setAppState] = useState<AppStateValue>("active");
  useEffect(() => {
    const listener = AppState.addEventListener("change", (nextState: AppStateStatus) => {
      setAppState(nextState);
      if (nextState === "active") {
        player.play();
      } else if (nextState === "background") {
        player.pause();
      }
    });
    Object.assign(player, { loop: true, volume });
    if (sound === null) return;
    playExclusive(player);
    return () => {
      listener.remove();
      releaseAudio(player);
    };
  }, [player, sound, volume, appState]);
}