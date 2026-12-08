import { useCallback, useState } from "react";
import { jobOffers as seedOffers } from "../data";
import { canPublishOffer, makeJobOffer } from "../utils/jobs";
import type { Account, JobOffer, JobOfferInput } from "../types";
import { useSequence } from "./useSequence";

export type JobsState = ReturnType<typeof useJobOffers>;

type SetOffers = (update: (current: JobOffer[]) => JobOffer[]) => void;
type NextId = (prefix: string) => string;

export function useJobOffers(account: Account) {
  const [offers, setOffers] = useState<JobOffer[]>(seedOffers);
  const publishOffer = usePublishOffer(account, setOffers);
  return { offers, publishOffer, canPublishOffer: canPublishOffer(account) };
}

function usePublishOffer(account: Account, setOffers: SetOffers) {
  const nextId = useSequence();
  return useCallback(
    (input: JobOfferInput) => addOffer({ input, account, nextId, setOffers }),
    [account, nextId, setOffers],
  );
}

type OfferDraft = {
  input: JobOfferInput;
  account: Account;
  nextId: NextId;
  setOffers: SetOffers;
};

function addOffer({ input, account, nextId, setOffers }: OfferDraft): boolean {
  if (!canPublishOffer(account)) return false;
  const offer = makeJobOffer(input, account.id, nextId("j"), new Date().toISOString());
  if (!offer) return false;
  setOffers((current) => [offer, ...current]);
  return true;
}
