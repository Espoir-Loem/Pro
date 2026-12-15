import type { JobOffer } from "../types";
import type { DeadlineTone } from "../types/utils/jobDeadline";

/** Soft background tints of offer cards. */
export const offerTints = [
  "bg-accent-soft",
  "bg-sky-soft",
  "bg-sand-soft",
  "bg-lilac-soft",
  "bg-warm-soft",
];

/** Stable tint of an offer, derived from its id. */
export function offerTint(id: string): string {
  const sum = [...id].reduce((total, char) => total + char.charCodeAt(0), 0);
  return offerTints[sum % offerTints.length] ?? "bg-accent-soft";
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

/** Count of offers shown under the Job title. */
export function offerCountLabel(count: number): string {
  if (count === 0) return "Aucune offre près de chez vous.";
  return `${count} offre${count === 1 ? "" : "s"} près de chez vous.`;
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
