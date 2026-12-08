import { expect, it } from "vitest";
import type { TextLayoutEvent } from "react-native";
import {
  collapsedDescriptionLines,
  descriptionLayout,
  isDescriptionToggleVisible,
  isDescriptionTruncated,
} from "../src/shared/utils/description";

it("affiche le contrôle quand la description dépasse les lignes repliées", testTruncated);
it("masque le contrôle quand la description tient", testNotTruncated);
it("affiche le contrôle pour une description longue", testLongDescription);
it("affiche le contrôle quand le texte est déjà tronqué", testTruncatedFlag);
it("compare la longueur au seuil de 120 caractères", testLengthBoundary);
it("met à jour la troncature seulement quand la description est repliée", testLayout);

function testTruncated() {
  expect(isDescriptionTruncated(collapsedDescriptionLines + 1)).toBe(true);
}

function testNotTruncated() {
  expect(isDescriptionTruncated(collapsedDescriptionLines)).toBe(false);
}

function testLongDescription() {
  expect(isDescriptionToggleVisible(false, "a".repeat(121))).toBe(true);
}

function testTruncatedFlag() {
  expect(isDescriptionToggleVisible(true, "")).toBe(true);
}

function testLengthBoundary() {
  expect(isDescriptionToggleVisible(false, "a".repeat(120))).toBe(false);
  expect(isDescriptionToggleVisible(false, "a".repeat(121))).toBe(true);
}

function testLayout() {
  const values: boolean[] = [];
  const setTruncated = (value: boolean) => values.push(value);
  const event = { nativeEvent: { lines: [{}, {}, {}, {}] } } as unknown as TextLayoutEvent;
  descriptionLayout(false, setTruncated)(event);
  expect(values).toEqual([true]);
  descriptionLayout(true, setTruncated)(event);
  expect(values).toEqual([true]);
}
