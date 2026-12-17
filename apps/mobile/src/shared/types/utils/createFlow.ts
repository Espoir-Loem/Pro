import type { AddDraft, AddStep, AddStepKey } from "./addFlow";
import type { SymbolName } from "../components/AppIcon";
import type { FeedSoundId } from "./feedSound";
import type { FilterId } from "./filters";
import type { CustomFilter } from "./customFilters";

export type CaptureMode = "video" | "photo" | "text";

export type ComposerAttachment = "photo" | "poll" | "document" | "event" | "offer";

export type AttachmentEditor = Exclude<ComposerAttachment, "photo" | "document">;

export type CreateMode = CaptureMode | "studio";

export type CreateScreenKey =
  "camera" | "review" | "post" | "compose" | "sounds" | "studio" | AttachmentEditor;

export type CreateState = {
  screen: CreateScreenKey;
  returnTo: CreateScreenKey;
  mode: CaptureMode;
  filter: FilterId;
  customFilters: CustomFilter[];
  customFilterId: string | null;
  sound: FeedSoundId | null;
  attachment: ComposerAttachment | null;
  draft: AddDraft;
  notice: string;
};

export type ModeChoice = { mode: CreateMode; title: string; locked: boolean };

/** Media part of the create state, reset when the page reopens. */
export type FilterMedia = Pick<
  CreateState,
  "filter" | "customFilters" | "customFilterId" | "sound" | "attachment"
>;

export type ToolChoice = {
  kind: ComposerAttachment;
  title: string;
  icon: "photo" | "chart.bar" | "doc.text" | "calendar" | "briefcase";
  locked: boolean;
};

export type AttachmentSummary = { title: string; detail: string };

export type StudioKey =
  "video" | "photo" | "flyer" | "document" | "poll" | "event" | "offer" | "audio";

export type StudioChoice = {
  key: StudioKey;
  title: string;
  icon: SymbolName;
  locked: boolean;
  soon: boolean;
};

export type EditorStepKey = Exclude<
  AddStepKey,
  "visual" | "caption" | "body" | "photos" | "document"
>;

export type EditorStep = AddStep & { key: EditorStepKey };
