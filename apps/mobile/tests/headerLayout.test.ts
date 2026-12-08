import { expect, it } from "vitest";
import {
  headerActionsHeight,
  headerBarHeight,
  headerPadding,
} from "../src/shared/utils/headerLayout";
import { space } from "../src/shared/utils/theme";

it("réserve la hauteur du header sous l'encoche", testPadding);

function testPadding() {
  expect(headerBarHeight()).toBe(headerActionsHeight + space.md + space.sm);
  expect(headerPadding(0)).toBe(headerBarHeight());
  expect(headerPadding(24) - headerPadding(0)).toBe(24);
}
