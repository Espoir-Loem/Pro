import type {
  VoiceNote,
  VoicePlayerAction,
  VoiceStatus,
  VoiceView,
} from "../types/utils/voiceNote";

/** A note shorter than one second is a slip of the finger, not a message. */
export const voiceMinMs = 1000;

/** Two minutes at most, as a voice note stays short. */
export const voiceMaxMs = 120000;

/** Minutes and seconds, as under a WhatsApp voice note. */
export function formatVoiceDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** The recorded file kept as a note, or null when nothing worth sending was recorded. */
export function keepVoice(uri: string | null, elapsedMs: number): VoiceNote | null {
  if (uri === null || elapsedMs < voiceMinMs) return null;
  return { uri, seconds: Math.round(elapsedMs / 1000) };
}

/** Share of the note already heard, between 0 and 1. */
export function voiceProgress(current: number, duration: number): number {
  if (duration <= 0) return 0;
  return Math.min(1, Math.max(0, current / duration));
}

/** Height of each waveform bar of a voice note and whether it was already heard. */
export function waveformBars(progress: number, count = 28) {
  const played = Math.round(Math.min(1, Math.max(0, progress)) * count);
  return Array.from({ length: count }, (_value, index) => ({
    height: 6 + ((index * 7) % 13),
    played: index < played,
  }));
}

/** A note at its end starts over; otherwise the button plays or pauses. */
export function voicePlayerAction(
  playing: boolean,
  current: number,
  duration: number,
): VoicePlayerAction {
  if (playing) return "pause";
  return duration > 0 && current >= duration - 0.05 ? "restart" : "play";
}

/** Recording stops by itself past the limit. */
export function voiceLimitReached(elapsedMs: number): boolean {
  return elapsedMs >= voiceMaxMs;
}

/** What a voice bubble shows: the time heard while playing, the full length otherwise. */
export function voiceView(status: VoiceStatus, seconds: number): VoiceView {
  const duration = status.duration > 0 ? status.duration : seconds;
  return {
    playing: status.playing,
    progress: voiceProgress(status.currentTime, duration),
    label: formatVoiceDuration(status.playing ? status.currentTime : duration),
    action: voicePlayerAction(status.playing, status.currentTime, duration),
  };
}
