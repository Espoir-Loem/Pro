import type { VoiceNote } from "./voiceNote";

export type MediaAttachment = {
  kind: "photo" | "video";
  uri: string;
  width: number;
  height: number;
};

export type DocumentAttachment = { kind: "document"; uri: string; name: string; size: number };

export type VoiceAttachment = { kind: "voice" } & VoiceNote;

export type ChatAttachment = MediaAttachment | DocumentAttachment | VoiceAttachment;

export type PickedMedia = { uri: string; type?: string | null; width: number; height: number };

export type PickedDocument = { uri: string; name: string; size?: number | null };

export type MediaBox = { width: number; height: number };

export type AttachmentDraft = { conversationId: string; ids: readonly string[]; sentAt: string };
