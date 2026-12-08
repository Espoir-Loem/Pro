import { expect, it } from "vitest";
import { mascotOf } from "../src/shared/utils/mascot";

it("garde la même mascotte pour toutes les graines", testSameAnimal);
it("fait varier la teinte de fond selon la graine", testVariety);
it("accepte une graine vide", testEmpty);

function testSameAnimal() {
  const animals = new Set(["EL", "AK", "SK", "AM", "RN", "AP"].map((seed) => mascotOf(seed).animal));
  expect(animals.size).toBe(1);
}

function testVariety() {
  const tints = new Set(["EL", "AK", "SK", "AM", "RN", "AP"].map((seed) => mascotOf(seed).background));
  expect(tints.size).toBeGreaterThan(1);
}

function testEmpty() {
  expect(mascotOf("").background).toMatch(/^#/);
}
