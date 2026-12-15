import { expect, it } from "vitest";
import {
  deadlineChipClass,
  offerTags,
  saveButtonClass,
  offerTint,
  offerTints,
} from "../src/shared/utils/jobCard";

it("attribue toujours la même teinte à une offre", testStableTint);
it("répartit les offres sur les teintes", testSpread);
it("remplit le signet seulement quand l'offre est enregistrée", testSave);
it("étiquette le temps, le lieu puis le contrat", testTags);
it("colore la puce d'échéance selon l'urgence", testChip);

function testStableTint() {
  expect(offerTint("j1")).toBe(offerTint("j1"));
  expect(offerTints).toContain(offerTint("j1"));
  expect(offerTint("j1")).toMatch(/^#[0-9A-F]{6}$/);
}

function testSpread() {
  const tints = new Set(["j1", "j2", "j3", "j4", "j5"].map(offerTint));
  expect(tints.size).toBeGreaterThan(2);
}

function testChip() {
  expect(deadlineChipClass("urgent")).toContain("text-warm");
  expect(deadlineChipClass("closed")).toContain("text-muted");
  expect(deadlineChipClass("open")).toContain("text-ink");
}

function testSave() {
  expect(saveButtonClass(false)).toContain("border-ink/20");
  expect(saveButtonClass(false)).not.toContain("bg-");
  expect(saveButtonClass(true)).toContain("bg-ink");
}

function testTags() {
  const terms = { schedule: "Temps plein", workplace: "Sur place", contract: "Stage" } as const;
  expect(offerTags(terms)).toEqual(["Temps plein", "Sur place", "Stage"]);
}
