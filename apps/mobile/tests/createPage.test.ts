import { expect, it } from "vitest";
import {
  modeLabelClass,
  reviewActionLabel,
  shutterCoreClass,
} from "../src/shared/utils/createPage";

it("met en avant le mode actif sur fond sombre ou clair", testModeClass);
it("dessine le déclencheur selon le mode et l'enregistrement", testShutter);

function testModeClass() {
  expect(modeLabelClass(true, "dark")).toContain("text-play");
  expect(modeLabelClass(false, "dark")).toContain("text-play/60");
  expect(modeLabelClass(true, "light")).toContain("text-ink");
  expect(modeLabelClass(false, "light")).toContain("text-muted");
}

function testShutter() {
  expect(shutterCoreClass("photo", false)).toContain("bg-play");
  expect(shutterCoreClass("video", false)).toContain("rounded-full bg-record");
  expect(shutterCoreClass("video", true)).toContain("rounded-lg bg-record");
}

it("annonce l'application du filtre pendant l'écriture des photos", () => {
  expect(reviewActionLabel(false)).toBe("Suivant");
  expect(reviewActionLabel(true)).toBe("Application du filtre…");
});
