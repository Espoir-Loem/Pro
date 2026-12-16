import { expect, it } from "vitest";
import { logoColor } from "../src/shared/utils/brandHeader";

it("utilise le gris bleu de la marque sur le fond sombre du feed", testLogoColorOnFeed);
it("utilise l'encre sombre sur les fonds clairs", testLogoColorOnLight);

function testLogoColorOnFeed() {
  expect(logoColor(true)).toBe("#B4BED1");
}

function testLogoColorOnLight() {
  expect(logoColor(false)).toBe("#171A1F");
}
