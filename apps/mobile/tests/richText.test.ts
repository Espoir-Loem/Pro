import { expect, it } from "vitest";
import { parseRichText } from "../src/shared/utils/richText";

it("garde un texte simple", testPlain);
it("reconnaît le gras, l'italique et le code", testStyles);
it("mélange styles et texte brut dans l'ordre", testMixed);
it("laisse un marqueur non fermé en texte brut", testUnmatched);
it("renvoie une liste vide pour une chaîne vide", testEmpty);

function testPlain() {
  expect(parseRichText("Bonjour")).toEqual([{ text: "Bonjour", style: "plain" }]);
}

function testStyles() {
  expect(parseRichText("**fort**")).toEqual([{ text: "fort", style: "bold" }]);
  expect(parseRichText("_doux_")).toEqual([{ text: "doux", style: "italic" }]);
  expect(parseRichText("`code`")).toEqual([{ text: "code", style: "code" }]);
}

function testMixed() {
  const expected = [
    { text: "Un ", style: "plain" },
    { text: "deux", style: "bold" },
    { text: " trois", style: "plain" },
  ];
  expect(parseRichText("Un **deux** trois")).toEqual(expected);
}

function testUnmatched() {
  expect(parseRichText("**ouvert")).toEqual([{ text: "**ouvert", style: "plain" }]);
}

function testEmpty() {
  expect(parseRichText("")).toEqual([]);
}
