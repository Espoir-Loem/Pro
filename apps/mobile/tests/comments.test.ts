import { expect, it } from "vitest";
import { personalAccount } from "../src/shared/utils/accounts";
import {
  checkComment,
  commentCount,
  commentLimit,
  commentsFor,
  makeComment,
} from "../src/shared/utils/comments";
import type { Account, Comment } from "../src/shared/types";

it("accepte un commentaire nettoyé", testValid);
it("refuse un commentaire vide ou trop long", testInvalid);
it("construit un commentaire attribué au compte", testMake);
it("filtre les commentaires par vidéo", testFilter);
it("ajoute les nouveaux commentaires au compteur", testCount);

function testValid() {
  expect(checkComment("  Très utile  ")).toEqual({ ok: true, body: "Très utile" });
  expect(checkComment("a".repeat(commentLimit)).ok).toBe(true);
}

function testInvalid() {
  expect(checkComment("   ")).toMatchObject({ ok: false, reason: "empty" });
  expect(checkComment("a".repeat(commentLimit + 1))).toMatchObject({
    ok: false,
    reason: "too_long",
  });
}

function testMake() {
  const comment = makeComment("Bravo", "v1", account(), meta());
  expect(comment).toEqual(commentShape());
}

function commentShape() {
  return {
    id: "c-new",
    publishedAt: "2026-12-08T10:00:00",
    videoId: "v1",
    author: "Page test",
    initials: "PT",
    body: "Bravo",
  };
}

function testFilter() {
  const list = [comment("c1", "v1"), comment("c2", "v2"), comment("c3", "v1")];
  expect(commentsFor(list, "v1").map((item) => item.id)).toEqual(["c1", "c3"]);
}

function testCount() {
  expect(commentCount("19", 2)).toBe("21");
  expect(commentCount("inconnu", 1)).toBe("1");
}

function comment(id: string, videoId: string): Comment {
  return {
    id,
    videoId,
    author: "Test",
    initials: "T",
    body: "Texte",
    publishedAt: "2026-12-08T10:00:00",
  };
}

function account(): Account {
  return personalAccount(
    { kind: "personal", name: "Page test", trade: "Test", city: "Test", parentId: null },
    "a-test",
  );
}

function meta() {
  return { id: "c-new", publishedAt: "2026-12-08T10:00:00" };
}
