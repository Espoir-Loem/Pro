import { expect, it } from "vitest";
import {
  sheetBackdropOpacity,
  sheetDragOffset,
  shouldDismissSheet,
} from "../src/shared/utils/sheetMotion";

it("suit le doigt vers le bas sans résistance", testDownwardDrag);
it("résiste quand on tire le sheet vers le haut", testRubberBand);
it("ferme au-delà d'un tiers de la hauteur", testDistanceDismiss);
it("ferme sur un geste rapide vers le bas", testFlingDismiss);
it("revient en place sur un geste rapide vers le haut", testUpwardFling);
it("revient en place sur un petit geste lent", testSmallDrag);
it("éteint le voile à mesure que le sheet descend", testBackdrop);

function testDownwardDrag() {
  expect(sheetDragOffset(120)).toBe(120);
}

function testRubberBand() {
  const offset = sheetDragOffset(-100);
  expect(offset).toBeLessThan(0);
  expect(offset).toBeGreaterThan(-100);
}

function testDistanceDismiss() {
  expect(shouldDismissSheet(300, 0, 800)).toBe(true);
}

function testFlingDismiss() {
  expect(shouldDismissSheet(40, 1200, 800)).toBe(true);
}

function testUpwardFling() {
  expect(shouldDismissSheet(400, -900, 800)).toBe(false);
}

function testSmallDrag() {
  expect(shouldDismissSheet(80, 200, 800)).toBe(false);
}

function testBackdrop() {
  expect(sheetBackdropOpacity(0, 800)).toBe(1);
  expect(sheetBackdropOpacity(400, 800)).toBe(0.5);
  expect(sheetBackdropOpacity(1200, 800)).toBe(0);
  expect(sheetBackdropOpacity(-50, 800)).toBe(1);
}
