import { expect, it } from "vitest";
import { headerBarHeight, headerPadding } from "../src/shared/utils/headerLayout";

it("réserve la hauteur du header sous l'encoche", testPadding);

function testPadding() {
  expect(headerBarHeight()).toBe(76);
  expect(headerPadding(0)).toBe(76);
  expect(headerPadding(24)).toBe(100);
  expect(headerPadding(24)).toBeGreaterThan(headerPadding(0));
}
