import { expect, it } from "vitest";
import { jobOffers } from "../src/shared/data";
import {
  filterOffers,
  jobEmptyLabel,
  jobFilterGroups,
  jobFilterOptions,
  toggleJobFilter,
} from "../src/shared/utils/jobFilters";

it("propose temps, lieu puis contrat", testOptions);
it("ajoute puis retire un filtre", testToggle);
it("garde toutes les offres sans filtre", testNone);
it("combine les familles et accepte plusieurs valeurs d'une famille", testCombine);
it("range les filtres du panneau par famille", testGroups);
it("explique une liste vide selon les filtres", testEmpty);

function testOptions() {
  expect(jobFilterOptions.slice(0, 3)).toEqual(["Temps plein", "Temps partiel", "Sur place"]);
  expect(jobFilterOptions).toContain("Stage");
}

function testToggle() {
  expect(toggleJobFilter([], "CDI")).toEqual(["CDI"]);
  expect(toggleJobFilter(["CDI", "Stage"], "CDI")).toEqual(["Stage"]);
}

function testNone() {
  expect(filterOffers(jobOffers, [])).toHaveLength(jobOffers.length);
}

function testCombine() {
  const ids = (selected: string[]) => filterOffers(jobOffers, selected).map((offer) => offer.id);
  expect(ids(["Stage"])).toEqual(["j2"]);
  expect(ids(["CDI", "Stage"])).toEqual(["j1", "j2"]);
  expect(ids(["Temps plein", "Mission"])).toEqual([]);
  expect(ids(["Hybride", "Mission"])).toEqual(["j3"]);
}

function testEmpty() {
  expect(jobEmptyLabel([])).toBe("Aucune offre affichée pour le moment.");
  expect(jobEmptyLabel(["CDI"])).toBe("Aucune offre ne correspond à ces filtres.");
}

function testGroups() {
  const titles = jobFilterGroups.map((group) => group.title);
  expect(titles).toEqual(["Temps de travail", "Lieu de travail", "Contrat"]);
  expect(jobFilterGroups[1]?.values).toEqual(["Sur place", "Hybride", "À distance"]);
}
