import type { JobOffer } from "../types";
import type { JobFilterGroup, JobFilterLook } from "../types/utils/jobFilters";
import { colors } from "./theme";
import { contracts, schedules, workplaces } from "./jobs";

const groups: JobFilterGroup[] = [
  { field: "schedule", values: schedules },
  { field: "workplace", values: workplaces },
  { field: "contract", values: contracts },
];

/** Every filter chip, in the order of the offer tags. */
export const jobFilterOptions: string[] = groups.flatMap((group) => [...group.values]);

/** Selection after tapping a filter: adds it, or removes it when already on. */
export function toggleJobFilter(selected: string[], value: string): string[] {
  if (selected.includes(value)) return selected.filter((item) => item !== value);
  return [...selected, value];
}

function groupMatches(offer: JobOffer, group: JobFilterGroup, selected: string[]): boolean {
  const chosen = group.values.filter((value) => selected.includes(value));
  return chosen.length === 0 || chosen.includes(offer[group.field]);
}

/** Offers matching every family that has a selection; any value within a family. */
export function filterOffers(offers: JobOffer[], selected: string[]): JobOffer[] {
  return offers.filter((offer) => groups.every((group) => groupMatches(offer, group, selected)));
}

/** Empty list message, depending on whether filters hide the offers. */
export function jobEmptyLabel(selected: string[]): string {
  if (selected.length > 0) return "Aucune offre ne correspond à ces filtres.";
  return "Aucune offre affichée pour le moment.";
}

/** Filter chips with the active ones first, in the order they were added. */
export function jobFilterChips(selected: string[]): string[] {
  return [...selected, ...jobFilterOptions.filter((option) => !selected.includes(option))];
}

const activeLook = {
  icon: "xmark",
  verb: "Retirer",
  frame: "flex-row-reverse border-ink pr-1.5 pl-3.5",
  badge: "h-6 w-6 items-center justify-center rounded-full bg-ink",
  tint: colors.surface,
} as const;

const idleLook = {
  icon: "plus",
  verb: "Ajouter",
  frame: "flex-row border-line pr-3.5 pl-3",
  badge: "items-center justify-center",
  tint: colors.ink,
} as const;

/** Look of a filter chip: a plus to add it, a cross to close it. */
export function jobFilterLook(label: string, active: boolean): JobFilterLook {
  const { verb, ...look } = active ? activeLook : idleLook;
  return { ...look, hint: `${verb} le filtre ${label}` };
}
