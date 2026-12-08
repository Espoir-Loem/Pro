import { expect, it } from "vitest";
import { isLeftSwipe } from "../src/shared/utils/gesture";

it("reconnaît un glissement horizontal vers la gauche", testLeft);
it("ignore les autres gestes", testOthers);

function testLeft() {
  expect(isLeftSwipe(-80, 10)).toBe(true);
  expect(isLeftSwipe(-40, -5)).toBe(true);
}

function testOthers() {
  expect(isLeftSwipe(80, 10)).toBe(false);
  expect(isLeftSwipe(-10, 0)).toBe(false);
  expect(isLeftSwipe(-60, 60)).toBe(false);
}
