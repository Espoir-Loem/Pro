import { expect, it } from "vitest";
import { hatchOffsets } from "../src/shared/utils/hatch";

it("place les hachures à intervalle régulier", testOffsets);
it("ne dessine rien sans largeur", testEmpty);

function testOffsets() {
  expect(hatchOffsets(40, 10)).toEqual([-20, -10, 0, 10, 20, 30, 40]);
}

function testEmpty() {
  expect(hatchOffsets(0, 10)).toEqual([]);
}
