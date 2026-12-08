import { expect, it } from "vitest";
import { animalOptions, mascotOf } from "../src/shared/utils/mascot";

it("reste stable pour une même graine", testStable);
it("varie selon la graine", testVariety);
it("respecte la mascotte choisie", testChosen);
it("accepte une graine vide", testEmpty);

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
