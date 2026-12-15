import type {
  AccountKind,
  CapturedUri,
  EventInput,
  JobOfferInput,
  PhotoRef,
  PollInput,
} from "../index";
import type { SymbolName } from "../components/AppIcon";

export type AddKind = "video" | "photo" | "text" | "poll" | "document" | "event" | "offer";

export type AddStepKey =
  | "visual"
  | "caption"
  | "body"
  | "role"
  | "place"
  | "description"
  | "photos"
  | "pollQuestion"
  | "pollDuration"
  | "document"
  | "eventInfo"
  | "eventWhen"
  | "eventCover";

export type AddStep = { key: AddStepKey; title: string; hint: string };

export type AddDraft = {
  posterId: string;
  caption: string;
  body: string;
  offer: JobOfferInput;
  photos: PhotoRef[];
  videoUri: CapturedUri | "";
  poll: PollInput;
  documentId: string;
  event: EventInput;
};

export type StepCheck = (draft: AddDraft) => boolean;

export type RecapBuilder = (draft: AddDraft) => RecapItem[];

export type AddChoiceInput = {
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
};

export type AddChoice = {
  kind: AddKind;
  title: string;
  description: string;
  icon: SymbolName;
  locked: boolean;
};

export type AddProgress = { label: string; filled: number; total: number };

export type RecapItem = { label: string; value: string; step: number };

export type ProgressSegment = { key: string; filled: boolean };

export type PostKind = Extract<AddKind, "photo" | "poll" | "document">;

export type PostStepKey = Extract<
  AddStepKey,
  "photos" | "pollQuestion" | "pollDuration" | "document"
>;

export type EventStepKey = Extract<AddStepKey, "eventInfo" | "eventWhen" | "eventCover">;
