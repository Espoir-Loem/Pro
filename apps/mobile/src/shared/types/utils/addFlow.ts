import type { AccountKind, JobOfferInput } from "../index";
import type { SymbolName } from "../components/AppIcon";

export type AddKind = "video" | "text" | "offer";

export type AddStepKey = "visual" | "caption" | "body" | "role" | "place" | "description";

export type AddStep = { key: AddStepKey; title: string; hint: string };

export type AddDraft = {
  posterId: string;
  caption: string;
  body: string;
  offer: JobOfferInput;
};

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
