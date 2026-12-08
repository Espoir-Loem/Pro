import { expect, it } from "vitest";
import { nextId } from "../src/shared/utils/identity";

it("incrémente un identifiant préfixé", testNextId);
it("ignore les suffixes non numériques", testIgnoredSuffixes);
it("compare les numéros en valeur, pas en texte", testNumericOrder);

function testNextId() {
  expect(nextId("a", [])).toBe("a-1");
  expect(nextId("a", ["a-1", "a-3", "a-espoir"])).toBe("a-4");
}

function testIgnoredSuffixes() {
  expect(nextId("j", ["j1", "j2"])).toBe("j-1");
  expect(nextId("t", ["t-0", "t-1.5", "t-x"])).toBe("t-1");
}

function testNumericOrder() {
  expect(nextId("t", ["t-9", "t-10"])).toBe("t-11");
}
