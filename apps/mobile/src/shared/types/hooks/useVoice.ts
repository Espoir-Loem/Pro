import type { VoiceNote } from "../utils/voiceNote";

export type VoiceRecorder = {
  recording: boolean;
  elapsedMs: number;
  notice: string;
  start: () => void;
  finish: () => Promise<VoiceNote | null>;
  cancel: () => void;
};

export type VoicePlayer = { playing: boolean; progress: number; label: string; toggle: () => void };
