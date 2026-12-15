import { expect, it } from "vitest";
import { composerCounter, composerHasText } from "../src/shared/utils/composer";

it("cache le compteur loin de la limite", testHiddenCounter);
it("affiche les caractères restants près de la limite", testRemainingCounter);
it("affiche un dépassement en négatif", testOverflowCounter);
it("ne montre l'envoi qu'avec du texte", testHasText);

function testHiddenCounter() {
  expect(composerCounter(10, 300)).toBeNull();
  expect(composerCounter(279, 300)).toBeNull();
}

function testRemainingCounter() {
  expect(composerCounter(280, 300)).toBe("20");
  expect(composerCounter(300, 300)).toBe("0");
}

function testOverflowCounter() {
  expect(composerCounter(305, 300)).toBe("-5");
}

function testHasText() {
  expect(composerHasText("")).toBe(false);
  expect(composerHasText("   ")).toBe(false);
  expect(composerHasText(" ok ")).toBe(true);
}
