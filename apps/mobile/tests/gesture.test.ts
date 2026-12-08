import { expect, it } from "vitest";
import { isRightSwipe } from "../src/shared/utils/gesture";

it("reconnaît un glissement horizontal vers la droite", testRight);
it("ignore les autres gestes", testOthers);

function testRight() {
  expect(isRightSwipe(80, 10)).toBe(true);
  expect(isRightSwipe(40, -5)).toBe(true);
}

function testOthers() {
  expect(isRightSwipe(-80, 10)).toBe(false);
  expect(isRightSwipe(10, 0)).toBe(false);
  expect(isRightSwipe(60, 60)).toBe(false);
}
