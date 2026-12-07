import { expect, it } from "vitest";
import { sheetTabs } from "./sheetTabs";

it("ordonne les trois onglets info, commentaires et likes", testSheetTabs);

function testSheetTabs() {
  expect(sheetTabs.map((tab) => tab.key)).toEqual(["description", "comments", "likes"]);
  expect(sheetTabs.map((tab) => tab.label)).toEqual(["Info", "Commentaires", "Likes"]);
}
