import { expect, it } from "vitest";
import {
  feedBufferOptions,
  feedVideoSource,
  isWarm,
  warmWindow,
} from "../src/shared/utils/feedPlayback";

it("garde la page active et ses voisines chargées", () => {
  const window = warmWindow(2, 5);
  expect(window).toEqual({ start: 1, end: 3 });
  expect(isWarm(1, window)).toBe(true);
  expect(isWarm(3, window)).toBe(true);
  expect(isWarm(0, window)).toBe(false);
});

it("borne la fenêtre aux extrémités du fil", () => {
  expect(warmWindow(0, 5)).toEqual({ start: 0, end: 1 });
  expect(warmWindow(4, 5)).toEqual({ start: 3, end: 4 });
  expect(warmWindow(-1, 5)).toEqual({ start: 0, end: 1 });
});

it("ne charge rien pour un fil vide", () => {
  expect(warmWindow(0, 0)).toEqual({ start: 0, end: -1 });
  expect(isWarm(0, warmWindow(0, 0))).toBe(false);
});

it("garde un asset embarqué sous forme d'identifiant", () => {
  expect(feedVideoSource(42)).toBe(42);
});

it("laisse un fichier local tel quel", () => {
  expect(feedVideoSource("file:///clip.mp4")).toBe("file:///clip.mp4");
});

it("active le cache natif pour une vidéo distante", () => {
  expect(feedVideoSource("https://cdn.test/clip.mp4")).toEqual({
    uri: "https://cdn.test/clip.mp4",
    useCaching: true,
  });
});

it("n'invente pas de source absente", () => {
  expect(feedVideoSource(null)).toBeNull();
});

it("borne la lecture en avance pour économiser les données", () => {
  expect(feedBufferOptions.preferredForwardBufferDuration).toBe(4);
  expect(feedBufferOptions.maxBufferBytes).toBeGreaterThan(0);
});
