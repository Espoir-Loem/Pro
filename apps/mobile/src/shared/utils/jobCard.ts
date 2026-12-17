import type { JobOffer } from "../types";
import type { DeadlineTone } from "../types/utils/jobDeadline";
import { cardGlow, cardTint, cardTints } from "./cardLook";

/** Soft background tints of offer cards. */
export const offerTints = cardTints;

/** Stable tint of an offer, derived from its id. */
export function offerTint(id: string): string {
  return cardTint(id);
}

const chipTones: Record<DeadlineTone, string> = {
  open: "text-ink",
  urgent: "text-warm",
  closed: "text-muted",
};

/** Weight and colour of the deadline text: warm when closing soon, muted once closed. */
export function deadlineChipClass(tone: DeadlineTone): string {
  return `font-bold ${chipTones[tone]}`;
}

const saveBase = "h-11 w-11 items-center justify-center rounded-full border";

/** Save toggle: outlined at rest, filled once the offer is saved. */
export function saveButtonClass(saved: boolean): string {
  return saved ? `${saveBase} border-ink bg-ink` : `${saveBase} border-ink/20`;
}

/** Tags of an offer card: working time, workplace, then contract. */
export function offerTags(offer: Pick<JobOffer, "schedule" | "workplace" | "contract">): string[] {
  return [offer.schedule, offer.workplace, offer.contract];
}

/** Background glow of an offer card: blobs in shades of its tint. */
export function offerGlow(id: string) {
  return cardGlow(id);
}
