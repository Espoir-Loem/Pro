import { expect, it } from "vitest";
import { withAlpha } from "../src/shared/utils/color";

it("convertit une couleur hexadécimale en rgba", testWithAlpha);

function testWithAlpha() {
  expect(withAlpha("#F6F4EE", 0.5)).toBe("rgba(246,244,238,0.5)");
  expect(withAlpha("#000000", 0)).toBe("rgba(0,0,0,0)");
  expect(withAlpha("0E5A4A", 1)).toBe("rgba(14,90,74,1)");
}
