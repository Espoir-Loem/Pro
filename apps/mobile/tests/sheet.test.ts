import { expect, it } from "vitest";
import { sheetBottomPadding, sheetRadii, sheetHeaderClass } from "../src/shared/utils/sheet";

it("reprend le rayon fourni par l'écran", testScreenRadius);
it("retombe sur le rayon par défaut", testFallbackRadius);
it("aligne l'en-tête selon la présence d'onglets", testHeaderClass);
it("garde le bas du sheet au-dessus de la barre système", testBottomPadding);

function testScreenRadius() {
  expect(sheetRadii(34)).toEqual({ topLeft: 34, topRight: 34, bottomRight: 0, bottomLeft: 0 });
}

function testFallbackRadius() {
  expect(sheetRadii(null)).toMatchObject({ topLeft: 22, topRight: 22, bottomLeft: 0 });
}

function testHeaderClass() {
  const withTabs = sheetHeaderClass(true);
  const withoutTabs = sheetHeaderClass(false);
  expect(withTabs).toContain("justify-between");
  expect(withTabs).not.toContain("justify-end");
  expect(withoutTabs).toContain("justify-end");
  expect(withoutTabs).not.toContain("justify-between");
}

function testBottomPadding() {
  expect(sheetBottomPadding(0)).toEqual({ paddingBottom: 16 });
  expect(sheetBottomPadding(34)).toEqual({ paddingBottom: 34 });
}
