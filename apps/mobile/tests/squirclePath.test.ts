import { expect, it } from "vitest";
import { colors } from "../src/shared/utils/theme";
import { cornerRadii, squircleLayer, squirclePath } from "../src/shared/utils/squirclePath";

it("trace un contour fermé", testClosed);
it("ne trace rien sans taille", testEmpty);
it("borne le rayon à la moitié du plus petit côté", testClamp);
it("garde des angles droits sans rayon", testSquareCorners);
it("prépare le calque SVG une fois mesuré", testLayer);
it("retombe sur un arrondi simple avant mesure", testFallback);
it("décline un rayon unique sur les quatre coins", testRadii);

function testClosed() {
  const path = squirclePath({ width: 200, height: 100, radii: cornerRadii(20) });
  expect(path.startsWith("M")).toBe(true);
  expect(path.endsWith("Z")).toBe(true);
  expect(path).not.toContain("NaN");
}

function testEmpty() {
  expect(squirclePath({ width: 0, height: 100, radii: cornerRadii(20) })).toBe("");
}

function testClamp() {
  const path = squirclePath({ width: 40, height: 20, radii: cornerRadii(99) });
  expect(path).toContain("a 10 10");
  expect(path).not.toContain("NaN");
}

function testSquareCorners() {
  const radii = { topLeft: 24, topRight: 24, bottomRight: 0, bottomLeft: 0 };
  const path = squirclePath({ width: 200, height: 100, radii });
  expect(path).toContain("L 200 100");
  expect(path).toContain("L 0 100");
}

function testRadii() {
  expect(cornerRadii(8)).toEqual({ topLeft: 8, topRight: 8, bottomRight: 8, bottomLeft: 8 });
}

const spec = { radius: 16, fill: colors.surface, stroke: colors.line };

function testLayer() {
  const layer = squircleLayer({ width: 100, height: 60 }, spec);
  expect(layer.path.startsWith("M 73.9 0.5")).toBe(true);
  expect(layer).toMatchObject({ strokeWidth: 1, fallback: {} });
}

function testFallback() {
  const layer = squircleLayer({ width: 0, height: 0 }, spec);
  expect(layer.path).toBe("");
  expect(layer.fallback).toMatchObject({ backgroundColor: colors.surface, borderWidth: 1 });
  expect(layer.fallback).toMatchObject({ borderTopLeftRadius: 16, borderColor: colors.line });
}
