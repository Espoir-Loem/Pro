import type { AddDraft, AddStep, AddStepKey } from "./addFlow";
import type { FeedSoundId } from "./feedSound";
import type { FilterId } from "./filters";

export type CaptureMode = "video" | "photo" | "text";

export type ComposerAttachment = "photo" | "poll" | "document" | "event" | "offer";

export type AttachmentEditor = Exclude<ComposerAttachment, "photo">;

export type CreateScreenKey = "camera" | "review" | "post" | "compose" | AttachmentEditor;

export type CreateState = {
  screen: CreateScreenKey;
  mode: CaptureMode;
  filter: FilterId;
  sound: FeedSoundId | null;
  attachment: ComposerAttachment | null;
  draft: AddDraft;
  notice: string;
};

export type ModeChoice = { mode: CaptureMode; title: string; locked: boolean };

export type ToolChoice = {
  kind: ComposerAttachment;
  title: string;
  icon: "photo" | "chart.bar" | "doc.text" | "calendar" | "briefcase";
  locked: boolean;
};

export type AttachmentSummary = { title: string; detail: string };

export type EditorStepKey = Exclude<AddStepKey, "visual" | "caption" | "body" | "photos">;

export type EditorStep = AddStep & { key: EditorStepKey };
