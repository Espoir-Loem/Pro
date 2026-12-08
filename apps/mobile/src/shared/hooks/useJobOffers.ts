import { useCallback, useState } from "react";
import { jobOffers as seedOffers } from "../data";
import { nextOffer } from "../utils/jobs";
import { canPublishOffer } from "../utils/permissions";
import type { Account, JobOffer, JobOfferInput } from "../types";
import { nextId } from "../utils/identity";
import type { JobsState, SetOffers, OfferDraft } from "../types/hooks/useJobOffers";

export function useJobOffers(account: Account): JobsState {
  const [offers, setOffers] = useState<JobOffer[]>(seedOffers);
  const publishOffer = usePublishOffer(account, offers, setOffers);
  return { offers, publishOffer, canPublishOffer: canPublishOffer(account) };
}

function usePublishOffer(account: Account, offers: JobOffer[], setOffers: SetOffers) {
  return useCallback(
    (input: JobOfferInput) => addOffer({ input, account, offers, setOffers }),
    [account, offers, setOffers],
  );
}

function addOffer({ input, account, offers, setOffers }: OfferDraft): boolean {
  const id = nextId(
    "j",
    offers.map((offer) => offer.id),
  );
  const offer = nextOffer(input, account, id, new Date().toISOString());
  if (!offer) return false;
  setOffers((current) => [offer, ...current]);
  return true;
}
