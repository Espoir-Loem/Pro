import { expect, it } from "vitest";
import {
  attachmentSummary,
  composerTools,
  createModes,
  editorTitle,
  studioChoices,
} from "../src/shared/utils/createChoices";
import { emptyAddDraft } from "../src/shared/utils/addFlow";

const person = { accountKind: "personal", canPublish: true, canPublishOffer: false } as const;
const company = { accountKind: "organization", canPublish: true, canPublishOffer: true } as const;

it("propose Vidéo, Photo, Texte et Créer sous la caméra", testModes);
it("liste les créations de Pro studio", testStudio);
it("marque bientôt les créations à venir", testStudioSoon);
it("verrouille Job selon le droit de publier une offre", testStudioRights);
it("garde PDF et Sondage dans la barre d'outils du composeur", testTools);
it("titre chaque éditeur plein écran", testTitles);
it("résume l'élément joint au texte", testSummary);

function testModes() {
  const titles = createModes(person).map((mode) => mode.title);
  expect(titles).toEqual(["Vidéo", "Photo", "Texte", "Créer"]);
  const blocked = createModes({ ...person, canPublish: false });
  expect(blocked.filter((mode) => mode.mode !== "studio").every((mode) => mode.locked)).toBe(true);
}

const studioKeys = ["video", "photo", "flyer", "document", "poll", "event", "offer", "audio"];

function testStudio() {
  expect(studioChoices(company).map((choice) => choice.key)).toEqual(studioKeys);
}

function testStudioSoon() {
  const soon = studioChoices(company).filter((choice) => choice.soon);
  expect(soon.map((choice) => choice.key)).toEqual(["flyer", "audio"]);
}

function testStudioRights() {
  expect(studioChoices(company).find((choice) => choice.key === "offer")?.locked).toBe(false);
  expect(studioChoices(person).find((choice) => choice.key === "offer")?.locked).toBe(true);
}

function testTools() {
  expect(composerTools(company).map((tool) => tool.kind)).toEqual(["photo", "poll", "document"]);
  expect(composerTools(person).map((tool) => tool.kind)).toContain("document");
  expect(composerTools({ ...company, canPublish: false }).every((tool) => tool.locked)).toBe(true);
}

function testTitles() {
  expect(editorTitle("poll")).toBe("Créer un sondage");
  expect(editorTitle("event")).toBe("Créer un événement");
}

function testSummary() {
  const draft = emptyAddDraft();
  expect(attachmentSummary("photo", { ...draft, photos: ["file:///a.jpg"] }).title).toBe("1 photo");
  expect(attachmentSummary("document", draft).detail).toContain("PDF");
  const event = { ...draft.event, title: " Salon ", place: "Brazzaville" };
  expect(attachmentSummary("event", { ...draft, event })).toEqual({
    title: "Salon",
    detail: "Brazzaville",
  });
}
