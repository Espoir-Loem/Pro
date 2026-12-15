export type VoiceNote = { uri: string; seconds: number };

export type VoicePlayerAction = "pause" | "restart" | "play";

export type VoiceStatus = { playing: boolean; currentTime: number; duration: number };

export type VoiceView = {
  playing: boolean;
  progress: number;
  label: string;
  action: VoicePlayerAction;
};
