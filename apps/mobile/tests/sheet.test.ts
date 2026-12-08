import { expect, it } from "vitest";
import { sheetCornerStyle, sheetHeaderClass } from "../src/shared/utils/sheet";

it("reprend le rayon fourni par l'écran", testScreenRadius);
it("retombe sur le rayon par défaut", testFallbackRadius);
it("aligne l'en-tête selon la présence d'onglets", testHeaderClass);

function testScreenRadius() {
  expect(sheetCornerStyle(34)).toEqual({ borderTopLeftRadius: 34, borderTopRightRadius: 34 });
}

function testFallbackRadius() {
  expect(sheetCornerStyle(null)).toEqual({ borderTopLeftRadius: 22, borderTopRightRadius: 22 });
}

function testHeaderClass() {
  const withTabs = sheetHeaderClass(true);
  const withoutTabs = sheetHeaderClass(false);
  expect(withTabs).toContain("justify-between");
  expect(withTabs).not.toContain("justify-end");
  expect(withoutTabs).toContain("justify-end");
  expect(withoutTabs).not.toContain("justify-between");
}
