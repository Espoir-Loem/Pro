import { expect, it } from "vitest";
import {
  attachmentSummary,
  composerTools,
  createModes,
  editorTitle,
} from "../src/shared/utils/createChoices";
import { emptyAddDraft } from "../src/shared/utils/addFlow";

const person = { accountKind: "personal", canPublish: true, canPublishOffer: false } as const;
const company = { accountKind: "organization", canPublish: true, canPublishOffer: true } as const;

it("propose Vidéo, Photo et Texte sous la caméra", testModes);
it("réserve l'offre aux organisations dans la barre d'outils", testTools);
it("titre chaque éditeur plein écran", testTitles);
it("résume l'élément joint au texte", testSummary);

function testModes() {
  expect(createModes(person).map((mode) => mode.title)).toEqual(["Vidéo", "Photo", "Texte"]);
  expect(createModes({ ...person, canPublish: false }).every((mode) => mode.locked)).toBe(true);
}

function testTools() {
  expect(composerTools(person).map((tool) => tool.kind)).not.toContain("offer");
  expect(composerTools(company).at(-1)).toMatchObject({ kind: "offer", locked: false });
  expect(composerTools({ ...company, canPublishOffer: false }).at(-1)?.locked).toBe(true);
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
