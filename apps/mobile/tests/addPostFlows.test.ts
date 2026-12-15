import { expect, it } from "vitest";
import { emptyAddDraft, recapItems, stepReady } from "../src/shared/utils/addFlow";
import { postInputs } from "../src/shared/utils/addPostFlows";
import type { AddDraft } from "../src/shared/types/utils/addFlow";

it("exige au moins une photo avant la légende", testPhotos);
it("exige une question et deux réponses au sondage", testPoll);
it("récapitule le sondage avec ses réponses et sa durée", testPollRecap);
it("récapitule le document choisi", testDocumentRecap);
it("prépare la publication avec sa pièce jointe", testPostInputs);

function draftWith(patch: Partial<AddDraft>): AddDraft {
  return { ...emptyAddDraft(), ...patch };
}

function testPhotos() {
  expect(stepReady("photo", 0, emptyAddDraft())).toBe(false);
  expect(stepReady("photo", 0, draftWith({ photos: ["coffee"] }))).toBe(true);
  expect(stepReady("photo", 2, draftWith({ photos: ["coffee"], caption: "Atelier" }))).toBe(true);
}

function testPoll() {
  const poll = { question: "Quel bois ?", options: ["Iroko", "", "", ""], days: 3 };
  expect(stepReady("poll", 0, draftWith({ poll }))).toBe(false);
  const ready = { ...poll, options: ["Iroko", "Okoumé", "", ""] };
  expect(stepReady("poll", 0, draftWith({ poll: ready }))).toBe(true);
  expect(stepReady("poll", 1, draftWith({ poll: { ...ready, days: 5 } }))).toBe(false);
}

function testPollRecap() {
  const poll = { question: "Quel bois ?", options: ["Iroko", "Okoumé", "", ""], days: 7 };
  expect(recapItems("poll", draftWith({ poll })).map((item) => item.value)).toEqual([
    "Quel bois ?",
    "Iroko / Okoumé",
    "1 semaine",
  ]);
}

function testDocumentRecap() {
  const items = recapItems("document", draftWith({ documentId: "d1", caption: "Mon CV" }));
  expect(items[0]?.value).toBe("Curriculum vitae (CV · PDF · 2 pages)");
  expect(items[1]).toEqual({ label: "Légende", value: "Mon CV", step: 1 });
}

function testPostInputs() {
  const poll = { question: " Quel bois ? ", options: ["Iroko", "Okoumé", "", ""], days: 7 };
  expect(postInputs.poll(draftWith({ poll }))).toEqual({
    body: "Quel bois ?",
    attachment: { kind: "poll", options: ["Iroko", "Okoumé"], days: 7 },
  });
  const photo = postInputs.photo(draftWith({ photos: ["coffee"], caption: "Atelier" }));
  expect(photo?.attachment).toEqual({ kind: "photo", photos: ["coffee"] });
  expect(postInputs.document(draftWith({ documentId: "inconnu" }))).toBeNull();
}
