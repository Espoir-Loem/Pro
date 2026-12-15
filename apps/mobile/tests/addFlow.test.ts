import { expect, it } from "vitest";
import {
  addActionLabel,
  addChoices,
  addCounter,
  choiceDivider,
  addProgress,
  addStepAt,
  addSteps,
  emptyAddDraft,
  isAddRecap,
  nextAddStep,
  previousAddStep,
  progressSegments,
  recapItems,
  stepReady,
  videoInputOf,
  publisherLine,
} from "../src/shared/utils/addFlow";
import type { JobOfferInput } from "../src/shared/types";
import type { AddDraft } from "../src/shared/types/utils/addFlow";

it("élide « de » devant une voyelle", testPublisherLine);
it("propose tous les types sauf l'offre à un compte personnel", testPersonChoices);
it("ajoute l'offre pour une organisation", testOrganizationChoices);
it("verrouille un choix que le rôle ne permet pas", testLockedChoice);
it("ne dépasse jamais trois étapes", testMaxSteps);
it("annonce l'étape puis le récapitulatif", testProgress);
it("avance jusqu'au récapitulatif et pas au-delà", testNext);
it("revient à la liste depuis la première étape", testPrevious);
it("bloque l'étape tant que le champ est invalide", testStepReady);
it("exige le salaire minimum et maximum à l'étape du poste", testSalaryStep);
it("exige une échéance avant de quitter l'étape du lieu", testDeadlineStep);
it("récapitule l'offre avec l'étape à modifier", testRecap);
it("prépare la vidéo avec les couleurs du visuel choisi", testVideoInput);
it("compte les caractères saisis sur la limite", testCounter);
it("continue puis publie sur le récapitulatif", testActionLabel);
it("remplit les segments jusqu'à l'étape courante", testSegments);
it("donne l'étape courante ou rien sur le récapitulatif", testStepAt);
it("sépare les types de publication sauf le dernier", testDivider);

const personKinds = ["video", "photo", "text", "poll", "document", "event"];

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

function testPersonChoices() {
  const kinds = addChoices({ accountKind: "personal", canPublish: true, canPublishOffer: false });
  expect(kinds.map((choice) => choice.kind)).toEqual(personKinds);
}

function testOrganizationChoices() {
  const kinds = addChoices({
    accountKind: "organization",
    canPublish: true,
    canPublishOffer: true,
  });
  expect(kinds.map((choice) => choice.kind)).toEqual([...personKinds, "offer"]);
}

function testLockedChoice() {
  const choices = addChoices({
    accountKind: "organization",
    canPublish: true,
    canPublishOffer: false,
  });
  const offer = choices.find((choice) => choice.kind === "offer");
  expect(offer?.locked).toBe(true);
  expect(choices[0]?.locked).toBe(false);
}

function testMaxSteps() {
  expect(addSteps.video.length).toBeLessThanOrEqual(3);
  expect(addSteps.text.length).toBeLessThanOrEqual(3);
  expect(addSteps.offer.length).toBe(3);
  expect(Object.values(addSteps).every((steps) => steps.length <= 3)).toBe(true);
}

function testProgress() {
  expect(addProgress("offer", 0)).toEqual({ label: "Étape 1 sur 3", filled: 1, total: 3 });
  expect(addProgress("offer", 3)).toEqual({ label: "Récapitulatif", filled: 3, total: 3 });
  expect(isAddRecap("offer", 3)).toBe(true);
  expect(isAddRecap("offer", 2)).toBe(false);
}

function testNext() {
  expect(nextAddStep("text", 0)).toBe(1);
  expect(nextAddStep("text", 1)).toBe(1);
}

function testPrevious() {
  expect(previousAddStep(2)).toBe(1);
  expect(previousAddStep(0)).toBeNull();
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

function testRecap() {
  const items = recapItems("offer", offerDraft());
  const city = items.find((item) => item.label === "Ville");
  expect(city).toEqual({ label: "Ville", value: "Brazzaville", step: 1 });
  expect(items.find((item) => item.label === "Temps de travail")?.value).toBe("Temps plein");
  expect(items.find((item) => item.label === "Lieu de travail")?.value).toBe("Sur place");
  expect(items.find((item) => item.label === "Échéance")?.value).toBe("31 déc. 2026");
  expect(items[0]?.label).toBe("Poste");
  expect(items.find((item) => item.label === "Salaire")?.value).toBe("200k-300k FCFA/mois");
}

function testVideoInput() {
  const draft = { ...emptyAddDraft(), posterId: "bureau", caption: "Réunion d'équipe" };
  expect(videoInputOf(draft)).toEqual({
    caption: "Réunion d'équipe",
    poster: "#1F2A3A",
    posterDeep: "#141C24",
  });
}

function testSegments() {
  const segments = progressSegments({ label: "Étape 2 sur 3", filled: 2, total: 3 });
  expect(segments.map((segment) => segment.filled)).toEqual([true, true, false]);
  expect(new Set(segments.map((segment) => segment.key)).size).toBe(3);
}

function testStepAt() {
  expect(addStepAt("offer", 1)?.key).toBe("place");
  expect(addStepAt("offer", 3)).toBeNull();
}

function testCounter() {
  expect(addCounter("  Bonjour ", 500)).toBe("7/500");
}

function testActionLabel() {
  expect(addActionLabel("offer", 1)).toBe("Continuer");
  expect(addActionLabel("offer", 3)).toBe("Publier");
}

function testPublisherLine() {
  expect(publisherLine("Espoir Loemba")).toBe("Publication au nom d'Espoir Loemba.");
  expect(publisherLine("Atelier Kongo")).toBe("Publication au nom d'Atelier Kongo.");
  expect(publisherLine("Mabiala")).toBe("Publication au nom de Mabiala.");
}

function testDivider() {
  expect(choiceDivider(0, 3)).toBe("border-b border-line");
  expect(choiceDivider(2, 3)).toBe("");
}
