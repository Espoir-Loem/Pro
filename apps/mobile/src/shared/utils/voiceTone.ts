import type { VoiceTone } from "../types/components/VoiceNote";
import { colors } from "./theme";

/** Colors of a voice bubble: light on my dark bubble, dark on the other side. */
export function voiceColors(tone: VoiceTone) {
  if (tone === "light") return { fore: colors.surface, track: "rgba(255,255,255,0.35)" };
  return { fore: colors.ink, track: colors.line };
}
