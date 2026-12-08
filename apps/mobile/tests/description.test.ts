import { expect, it } from "vitest";
import {
  collapsedDescriptionLines,
  isDescriptionToggleVisible,
  isDescriptionTruncated,
} from "../src/shared/utils/description";

it("affiche le contrôle quand la description dépasse les lignes repliées", testTruncated);
it("masque le contrôle quand la description tient", testNotTruncated);
it("affiche le contrôle pour une description longue", testLongDescription);

function testTruncated() {
  expect(isDescriptionTruncated(collapsedDescriptionLines + 1)).toBe(true);
}

function testNotTruncated() {
  expect(isDescriptionTruncated(collapsedDescriptionLines)).toBe(false);
}

function testLongDescription() {
  expect(isDescriptionToggleVisible(false, "a".repeat(121))).toBe(true);
}
