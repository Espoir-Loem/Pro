import type { Account, JobOffer, JobOfferInput } from "../index";

export type JobsState = {
  offers: JobOffer[];
  publishOffer: (input: JobOfferInput) => boolean;
  canPublishOffer: boolean;
};

export type SetOffers = (update: (current: JobOffer[]) => JobOffer[]) => void;

export type OfferDraft = {
  input: JobOfferInput;
  account: Account;
  offers: JobOffer[];
  setOffers: SetOffers;
};
