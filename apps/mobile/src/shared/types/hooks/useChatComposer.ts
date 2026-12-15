import type { AttachChoice } from "../utils/conversation";
import type { VoiceNote } from "../utils/voiceNote";

export type ChatComposerModel = {
  text: string;
  notice: string;
  menuOpen: boolean;
  change: (value: string) => void;
  toggleMenu: () => void;
  sendText: () => void;
  sendVoice: (note: VoiceNote) => void;
  attach: (key: AttachChoice["key"]) => void;
};
