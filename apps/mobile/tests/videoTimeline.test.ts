import { expect, it } from "vitest";
import {
  bubbleLeft,
  markerOffset,
  timelineHeight,
  timelineIdleHeight,
  timelineSeekHeight,
} from "../src/shared/utils/videoTimeline";

it("garde une ligne fine au repos et l'épaissit pendant la recherche", () => {
  expect(timelineHeight(false)).toBe(timelineIdleHeight);
  expect(timelineHeight(true)).toBe(timelineSeekHeight);
  expect(timelineIdleHeight).toBeLessThan(timelineSeekHeight);
});

it("centre le repère sauf aux extrémités", () => {
  expect(markerOffset(0)).toBe(0);
  expect(markerOffset(0.5)).toBe(-1);
  expect(markerOffset(1)).toBe(-2);
});

it("ramène la bulle de temps dans la piste", () => {
  expect(bubbleLeft(0, 300)).toBe(42);
  expect(bubbleLeft(0.5, 300)).toBe(150);
  expect(bubbleLeft(1, 300)).toBe(258);
  expect(bubbleLeft(0.5, 40)).toBe(20);
});
