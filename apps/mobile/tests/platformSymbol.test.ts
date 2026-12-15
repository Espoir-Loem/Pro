import { expect, it } from "vitest";
import { platformSymbol } from "../src/shared/utils/platformSymbol";

it("associe chaque symbole SF à son équivalent Material", testMapped);
it("garde un nom déjà décliné par plateforme", testObject);
it("laisse Android vide pour un symbole inconnu", testUnknown);

function testMapped() {
  expect(platformSymbol("chevron.left")).toEqual({ ios: "chevron.left", android: "chevron_left" });
  expect(platformSymbol("arrow.up")).toEqual({ ios: "arrow.up", android: "arrow_upward" });
  expect(platformSymbol("clock")).toEqual({ ios: "clock", android: "schedule" });
  expect(platformSymbol("mappin")).toEqual({ ios: "mappin", android: "location_on" });
  expect(platformSymbol("heart.fill")).toEqual({ ios: "heart.fill", android: "favorite" });
}

function testObject() {
  const name = { ios: "pencil" as const, android: "edit" as const };
  expect(platformSymbol(name)).toBe(name);
}

function testUnknown() {
  expect(platformSymbol("airplane")).toEqual({ ios: "airplane" });
}
