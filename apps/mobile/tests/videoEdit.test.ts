import { expect, it } from "vitest";
import {
  clampedTrim,
  formatClipTime,
  fullTrim,
  loopTrim,
  seekTrim,
  trimActive,
  trimEnd,
  trimmedLength,
} from "../src/shared/utils/videoEdit";

it("détecte un rognage actif", testActive);
it("borne le rognage à la durée du clip", testClamp);
it("ramène la lecture au début de la partie gardée", testLoop);

function testActive() {
  expect(trimActive(fullTrim)).toBe(false);
  expect(trimActive({ start: 1, end: null })).toBe(true);
  expect(trimActive({ start: 0, end: 5 })).toBe(true);
}

function testClamp() {
  expect(trimEnd({ start: 2, end: 30 }, 20)).toBe(20);
  expect(trimmedLength({ start: 2, end: 8 }, 20)).toBe(6);
  expect(clampedTrim({ start: 19.8, end: 20 }, 20, "start")).toEqual({ start: 19.5, end: null });
  expect(clampedTrim({ start: 5, end: 3 }, 20, "end")).toEqual({ start: 5, end: 5.5 });
  expect(clampedTrim({ start: 0, end: 20 }, 20, "end")).toEqual({ start: 0, end: null });
  expect(formatClipTime(75)).toBe("1:15");
}

function testLoop() {
  const player = { currentTime: 12, duration: 30 };
  seekTrim(player, { start: 5, end: null });
  expect(player.currentTime).toBe(5);
  loopTrim(player, { start: 5, end: 10 });
  expect(player.currentTime).toBe(5);
  player.currentTime = 8;
  loopTrim(player, { start: 5, end: 10 });
  expect(player.currentTime).toBe(8);
}
