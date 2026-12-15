import { expect, it } from "vitest";
import { jobOffers } from "../src/shared/data";
import {
  filterOffers,
  jobEmptyLabel,
  jobFilterChips,
  jobFilterLook,
  jobFilterOptions,
  toggleJobFilter,
} from "../src/shared/utils/jobFilters";

it("propose temps, lieu puis contrat", testOptions);
it("ajoute puis retire un filtre", testToggle);
it("garde toutes les offres sans filtre", testNone);
it("combine les familles et accepte plusieurs valeurs d'une famille", testCombine);
it("place les filtres actifs en tête", testChips);
it("montre un plus à ajouter et une croix à fermer", testLook);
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

function testChips() {
  expect(jobFilterChips([])).toEqual(jobFilterOptions);
  const chips = jobFilterChips(["Stage", "Hybride"]);
  expect(chips.slice(0, 3)).toEqual(["Stage", "Hybride", "Temps plein"]);
  expect(chips).toHaveLength(jobFilterOptions.length);
}

function testLook() {
  const idle = jobFilterLook("CDI", false);
  expect(idle).toMatchObject({ icon: "plus", hint: "Ajouter le filtre CDI" });
  const active = jobFilterLook("CDI", true);
  expect(active).toMatchObject({ icon: "xmark", hint: "Retirer le filtre CDI" });
  expect(active.frame).toContain("flex-row-reverse");
  expect(active.frame).not.toContain("bg-");
  expect(active.badge).toContain("bg-ink");
}
