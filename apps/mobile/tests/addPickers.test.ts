import { expect, it } from "vitest";
import {
  captionPlaceholder,
  durationDays,
  durationLabel,
  photoBadge,
  photoChoices,
  photoLabel,
  withPollOption,
} from "../src/shared/utils/addPickers";

it("numérote les photos dans l'ordre choisi", testBadge);
it("propose toutes les photos d'exemple", testChoices);
it("traduit la durée du sondage entre jours et libellé", testDuration);
it("remplace une seule réponse du sondage", testOption);
it("adapte l'exemple de légende au type de publication", testCaption);

function testBadge() {
  expect(photoBadge(["coffee", "camera"], "camera")).toBe("2");
  expect(photoBadge(["coffee"], "camera")).toBe("");
}

function testChoices() {
  expect(photoChoices).toContain("workspace-wood");
  expect(new Set(photoChoices).size).toBe(photoChoices.length);
  expect(photoLabel(photoChoices[0] ?? "coffee")).toBe("Photo 1");
}

function testDuration() {
  expect(durationLabel(7)).toBe("1 semaine");
  expect(durationDays("3 jours")).toBe(3);
  expect(durationDays("inconnu")).toBeNull();
}

function testOption() {
  expect(withPollOption(["a", "b", "", ""], 2, "c")).toEqual(["a", "b", "c", ""]);
}

function testCaption() {
  expect(captionPlaceholder("photo")).toContain("photos");
  expect(captionPlaceholder("document")).toContain("document");
  expect(captionPlaceholder("video")).toContain("vidéo");
}
