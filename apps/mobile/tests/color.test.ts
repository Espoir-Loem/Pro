import { expect, it } from "vitest";
import { shade, withAlpha } from "../src/shared/utils/color";

it("convertit une couleur hexadécimale en rgba", testWithAlpha);
it("décline une nuance de la même couleur", testShade);

function testWithAlpha() {
  expect(withAlpha("#F6F4EE", 0.5)).toBe("rgba(246,244,238,0.5)");
  expect(withAlpha("#000000", 0)).toBe("rgba(0,0,0,0)");
  expect(withAlpha("0E5A4A", 1)).toBe("rgba(14,90,74,1)");
}

function testShade() {
  expect(shade("#E2EFE9", 0, 0)).toBe("#E2EFE9");
  expect(shade("#808080", 0, 0)).toBe("#808080");
  const deeper = shade("#E2EFE9", -12, 25);
  expect(deeper).not.toBe("#E2EFE9");
  expect(parseInt(deeper.slice(1, 3), 16)).toBeLessThan(0xe2);
  expect(shade("#E2EFE9", 50, 0)).toBe("#FFFFFF");
}
