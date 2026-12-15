import { expect, it } from "vitest";
import { blobFrame, glowOf, seededRandom, svgId } from "../src/shared/utils/glow";

it("tire des nombres reproductibles entre 0 et 1", testRandom);
it("place des taches de nuances au hasard, stables par offre", testGlow);
it("place une tache en pixels dans la carte", testFrame);
it("nettoie un identifiant pour une référence SVG", testSvgId);

function testRandom() {
  const first = seededRandom("j1");
  const again = seededRandom("j1");
  const values = [first(), first(), first()];
  expect([again(), again(), again()]).toEqual(values);
  expect(values.every((value) => value >= 0 && value < 1)).toBe(true);
}

function testGlow() {
  const glow = glowOf("#E2EFE9", "j1");
  expect(glow.blobs).toHaveLength(4);
  expect(glowOf("#E2EFE9", "j1")).toEqual(glow);
  expect(glowOf("#E2EFE9", "j2")).not.toEqual(glow);
  expect(glow.blobs.every((blob) => blob.color !== "#E2EFE9")).toBe(true);
  expect(glow.blobs.every((blob) => blob.cx >= 0 && blob.cx <= 1 && blob.rx > 0)).toBe(true);
}

function testSvgId() {
  expect(svgId(":r1a:")).toBe("r1a");
}

function testFrame() {
  const blob = { cx: 0.5, cy: 0.25, rx: 0.5, ry: 0.4, color: "#E2EFE9" };
  expect(blobFrame(blob, { width: 200, height: 100 })).toEqual({
    cx: 100,
    cy: 25,
    rx: 100,
    ry: 40,
  });
}
