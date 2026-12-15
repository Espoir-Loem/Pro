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

/** Text colour of the deadline chip: warm when closing soon, muted once closed. */
export function deadlineChipClass(tone: DeadlineTone): string {
  return `text-sm font-bold ${chipTones[tone]}`;
}
