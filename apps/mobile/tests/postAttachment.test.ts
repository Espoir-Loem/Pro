import { expect, it } from "vitest";
import {
  documentSummary,
  photoTileClass,
  pollFooter,
  postKindLabel,
} from "../src/shared/utils/postAttachment";
import type { TextPost } from "../src/shared/types";

it("nomme le type de publication", testKind);
it("élargit une photo seule", testTiles);
it("annonce la fin du sondage sous ses réponses", testPoll);
it("résume le document pour le lecteur d'écran", testDocument);

const base: TextPost = {
  id: "t1",
  accountId: "a1",
  body: "Quel bois ?",
  publishedAt: "2026-12-15T08:00:00",
  likes: "0",
  comments: "0",
};

function testKind() {
  expect(postKindLabel(base)).toBe("Texte");
  expect(postKindLabel({ ...base, attachment: { kind: "photo", photos: ["coffee"] } })).toBe(
    "Photo",
  );
}

function testTiles() {
  expect(photoTileClass(1)).toBe("aspect-[4/3] w-full");
  expect(photoTileClass(3)).toBe("aspect-square w-[49%]");
}

function testPoll() {
  const poll: TextPost = { ...base, attachment: { kind: "poll", options: ["A", "B"], days: 3 } };
  expect(pollFooter(poll, new Date("2026-12-15T10:00:00"))).toBe(
    "0 vote · Se termine dans 3 jours",
  );
  expect(pollFooter(base, new Date())).toBe("");
}

function testDocument() {
  const document = { id: "d1", title: "CV", kind: "CV", pages: 2 };
  expect(documentSummary({ ...base, attachment: { kind: "document", document } })).toBe(
    "CV, CV · PDF · 2 pages",
  );
}
