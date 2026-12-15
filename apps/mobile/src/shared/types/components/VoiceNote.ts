import type { SymbolName } from "./AppIcon";
import type { VoiceRecorder } from "../hooks/useVoice";
import type { VoiceNote } from "../utils/voiceNote";

export type VoiceTone = "light" | "dark";

export type VoiceNotePlayerProps = { note: VoiceNote; tone: VoiceTone };

export type VoiceRecordingBarProps = {
  recorder: VoiceRecorder;
  onSend: (note: VoiceNote) => void;
};

export type MicButtonProps = { onPress: () => void; size?: number };

export type BarButtonProps = { label: string; icon: SymbolName; onPress: () => void };
