import { expect, it } from "vitest";
import { toggleItem } from "../src/shared/utils/list";

it("ajoute un élément absent", testAdd);
it("retire un élément présent", testRemove);
it("ne modifie pas la liste d'origine", testNoMutation);

function testAdd() {
  expect(toggleItem([], "a")).toEqual(["a"]);
  expect(toggleItem(["a"], "b")).toEqual(["a", "b"]);
}

function testRemove() {
  expect(toggleItem(["a", "b"], "a")).toEqual(["b"]);
}

function testNoMutation() {
  const items = ["a"];
  toggleItem(items, "b");
  expect(items).toEqual(["a"]);
}
