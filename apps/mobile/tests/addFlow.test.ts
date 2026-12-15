import { expect, it } from "vitest";
import {
  addCounter,
  addSteps,
  emptyAddDraft,
  stepReady,
  videoInputOf,
  publisherLine,
} from "../src/shared/utils/addFlow";
import type { JobOfferInput } from "../src/shared/types";
import type { AddDraft } from "../src/shared/types/utils/addFlow";

it("élide « de » devant une voyelle", testPublisherLine);
it("ne dépasse jamais trois étapes", testMaxSteps);
it("bloque l'étape tant que le champ est invalide", testStepReady);
it("exige le salaire minimum et maximum à l'étape du poste", testSalaryStep);
it("exige une échéance avant de quitter l'étape du lieu", testDeadlineStep);
it("prépare la vidéo avec les couleurs du visuel choisi", testVideoInput);
it("compte les caractères saisis sur la limite", testCounter);

const offer: JobOfferInput = {
  title: "Menuisier agenceur",
  trade: "Menuiserie",
  city: "Brazzaville",
  contract: "CDI",
  schedule: "Temps plein",
  workplace: "Sur place",
  description: "Pose de cuisines et agencement sur mesure en atelier.",
  deadline: "2026-12-31",
  salaryMin: "200000",
  salaryMax: "300000",
};

function offerDraft(): AddDraft {
  return { ...emptyAddDraft(), offer: { ...offer } };
}

function testMaxSteps() {
  expect(addSteps.video.length).toBeLessThanOrEqual(3);
  expect(addSteps.text.length).toBeLessThanOrEqual(3);
  expect(addSteps.offer.length).toBe(3);
  expect(Object.values(addSteps).every((steps) => steps.length <= 3)).toBe(true);
}

function testStepReady() {
  const draft = emptyAddDraft();
  expect(stepReady("video", 0, draft)).toBe(true);
  expect(stepReady("video", 1, draft)).toBe(false);
  expect(stepReady("video", 1, { ...draft, caption: "Pose d'un comptoir" })).toBe(true);
  expect(stepReady("offer", 0, draft)).toBe(false);
  expect(stepReady("offer", 0, offerDraft())).toBe(true);
  expect(stepReady("offer", 2, offerDraft())).toBe(true);
}

function testSalaryStep() {
  const badSalary = { ...offer, salaryMax: "" };
  expect(stepReady("offer", 0, { ...offerDraft(), offer: badSalary })).toBe(false);
}

function testDeadlineStep() {
  const noDeadline = { ...offer, deadline: "" };
  expect(stepReady("offer", 1, { ...offerDraft(), offer: noDeadline })).toBe(false);
  expect(stepReady("offer", 1, offerDraft())).toBe(true);
}

function testVideoInput() {
  const draft = { ...emptyAddDraft(), posterId: "bureau", caption: "Réunion d'équipe" };
  expect(videoInputOf(draft)).toEqual({
    caption: "Réunion d'équipe",
    poster: "#1F2A3A",
    posterDeep: "#141C24",
  });
}

function testCounter() {
  expect(addCounter("  Bonjour ", 500)).toBe("7/500");
}

function testPublisherLine() {
  expect(publisherLine("Espoir Loemba")).toBe("Publication au nom d'Espoir Loemba.");
  expect(publisherLine("Atelier Kongo")).toBe("Publication au nom d'Atelier Kongo.");
  expect(publisherLine("Mabiala")).toBe("Publication au nom de Mabiala.");
}
