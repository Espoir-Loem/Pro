import type { JobOffer } from "../types";
import type { JobFilterGroup } from "../types/utils/jobFilters";
import { contracts, schedules, workplaces } from "./jobs";

/** Filter families, as the filter sheet lists them. */
export const jobFilterGroups: JobFilterGroup[] = [
  { field: "schedule", title: "Temps de travail", values: schedules },
  { field: "workplace", title: "Lieu de travail", values: workplaces },
  { field: "contract", title: "Contrat", values: contracts },
];

/** Every filter chip, in the order of the offer tags. */
export const jobFilterOptions: string[] = jobFilterGroups.flatMap((group) => [...group.values]);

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
  return offers.filter((offer) =>
    jobFilterGroups.every((group) => groupMatches(offer, group, selected)),
  );
}

/** Empty list message, depending on whether filters hide the offers. */
export function jobEmptyLabel(selected: string[]): string {
  if (selected.length > 0) return "Aucune offre ne correspond à ces filtres.";
  return "Aucune offre affichée pour le moment.";
}
