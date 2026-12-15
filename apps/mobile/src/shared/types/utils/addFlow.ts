import type { AccountKind, JobOfferInput } from "../index";

export type AddKind = "video" | "text" | "offer";

export type AddStep = { key: string; title: string; hint: string };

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
  icon: string;
  locked: boolean;
};

export type AddProgress = { label: string; filled: number; total: number };

export type RecapItem = { label: string; value: string; step: number };
