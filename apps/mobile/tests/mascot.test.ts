import { expect, it } from "vitest";
import { accounts } from "../src/shared/data";
import { animalOptions, mascotOf, nextMascot } from "../src/shared/utils/mascot";
import type { Account, AnimalKind } from "../src/shared/types";

it("reste stable pour une même graine", testStable);
it("varie selon la graine", testVariety);
it("respecte la mascotte choisie", testChosen);
it("accepte une graine vide", testEmpty);
it("attribue une mascotte libre à une nouvelle entreprise", testNext);
it("donne des mascottes distinctes aux entreprises de démonstration", testSeeds);

function testStable() {
  expect(mascotOf("EL")).toEqual(mascotOf("EL"));
}

function testVariety() {
  const animals = new Set(
    ["EL", "AK", "SK", "AM", "RN", "AP"].map((seed) => mascotOf(seed).animal),
  );
  expect(animals.size).toBeGreaterThan(1);
}

function testChosen() {
  for (const animal of animalOptions) {
    expect(mascotOf("EL", animal).animal).toBe(animal);
  }
}

function testEmpty() {
  expect(mascotOf("").background).toMatch(/^#/);
}

function testNext() {
  expect(nextMascot([])).toBe("chat");
  expect(nextMascot([organization("chat")])).toBe("renard");
  expect(nextMascot([organization("chat"), organization("renard")])).toBe("hibou");
}

function testSeeds() {
  const orgs = accounts.filter((account) => account.kind === "organization");
  const animals = orgs.map((account) => mascotOf(account.name, account.mascot).animal);
  expect(new Set(animals).size).toBe(animals.length);
}

function organization(mascot: AnimalKind): Account {
  return { id: "a-" + mascot, kind: "organization", mascot } as Account;
}
