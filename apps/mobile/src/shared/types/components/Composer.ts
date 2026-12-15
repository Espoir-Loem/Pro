import type { ReactNode } from "react";
import type { VoiceNote } from "../utils/voiceNote";

export type Props = {
  value: string;
  notice: string;
  limit: number;
  valid: boolean;
  placeholder: string;
  onChange: (value: string) => void;
  onSend: () => void;
  leading?: ReactNode;
  onVoice?: (note: VoiceNote) => void;
};

export type VoiceComposerProps = Props & { onVoice: (note: VoiceNote) => void };

export type ComposerFrameProps = Props & { pill: ReactNode };

export type ComposerPillProps = Props & { idle?: ReactNode };

export type SendButtonProps = {
  disabled: boolean;
  onPress: () => void;
};
