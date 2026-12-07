import { expect, it } from "vitest";
import { sheetTabs } from "./sheetTabs";

it("ordonne les onglets description, commentaires, likes et vues", testSheetTabs);

function testSheetTabs() {
  expect(sheetTabs.map((tab) => tab.key)).toEqual(["description", "comments", "likes", "views"]);
  expect(sheetTabs.map((tab) => tab.label)).toEqual([
    "Description",
    "Commentaires",
    "Likes",
    "Vues",
  ]);
}
