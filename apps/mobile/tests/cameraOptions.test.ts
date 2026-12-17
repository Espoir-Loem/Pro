import { expect, it } from "vitest";
import {
  cameraToolChoices,
  cycleCountdown,
  cycleDuration,
  cycleRatio,
  defaultCameraOptions,
  frameHeightForWidth,
} from "../src/shared/utils/cameraOptions";

it("cycle les options au tap", testCycles);
it("calcule la hauteur du cadre selon le ratio", testFrame);
it("décrit les six outils avec leur valeur", testChoices);

function testCycles() {
  expect(cycleCountdown(0)).toBe(3);
  expect(cycleCountdown(3)).toBe(10);
  expect(cycleCountdown(10)).toBe(0);
  expect(cycleDuration(15)).toBe(60);
  expect(cycleDuration(60)).toBe(180);
  expect(cycleDuration(180)).toBe(15);
  expect(cycleRatio("full")).toBe("9:16");
  expect(cycleRatio("1:1")).toBe("full");
}

function testFrame() {
  expect(frameHeightForWidth(360, "full")).toBe(0);
  expect(frameHeightForWidth(360, "9:16")).toBe(640);
  expect(frameHeightForWidth(360, "4:5")).toBe(450);
  expect(frameHeightForWidth(360, "1:1")).toBe(360);
}

function testChoices() {
  const keys = cameraToolChoices(defaultCameraOptions).map((choice) => choice.key);
  expect(keys).toEqual(["torch", "countdown", "mirror", "duration", "ratio", "grid"]);
  const lit = cameraToolChoices({ ...defaultCameraOptions, torch: true, countdown: 3 });
  expect(lit[0]).toMatchObject({ active: true });
  expect(lit[1]).toMatchObject({ active: true, valueLabel: "3s" });
  expect(lit[3]).toMatchObject({ active: false, valueLabel: "60s" });
}
