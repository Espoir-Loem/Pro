import type {
  AccountKind,
  CapturedUri,
  EventInput,
  JobOfferInput,
  PhotoRef,
  PollInput,
  SharedDocument,
} from "../index";
import type { VideoTrim } from "./videoEdit";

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
  videoTrim: VideoTrim;
  poll: PollInput;
  documentId: string;
  documents: SharedDocument[];
  event: EventInput;
};

export type StepCheck = (draft: AddDraft) => boolean;

export type AddChoiceInput = {
  accountKind: AccountKind;
  canPublish: boolean;
  canPublishOffer: boolean;
};

export type PostKind = Extract<AddKind, "photo" | "poll" | "document">;

export type PostStepKey = Extract<
  AddStepKey,
  "photos" | "pollQuestion" | "pollDuration" | "document"
>;

export type EventStepKey = Extract<AddStepKey, "eventInfo" | "eventWhen" | "eventCover">;
