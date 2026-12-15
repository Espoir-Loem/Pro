import { expect, it } from "vitest";
import { deadlineChipClass, offerTint, offerTints } from "../src/shared/utils/jobCard";

it("attribue toujours la même teinte à une offre", testStableTint);
it("répartit les offres sur les teintes", testSpread);
it("colore la puce d'échéance selon l'urgence", testChip);

function testStableTint() {
  expect(offerTint("j1")).toBe(offerTint("j1"));
  expect(offerTints).toContain(offerTint("j1"));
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
