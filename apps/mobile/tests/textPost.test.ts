import { expect, it } from "vitest";
import {
  checkTextPost,
  makeTextPost,
  textPostCounter,
  textPostLimit,
} from "../src/shared/utils/textPost";

it("accepte un texte entre 1 et 500 caractères", testValidText);
it("refuse un texte vide", testEmptyText);
it("refuse un texte de plus de 500 caractères", testLongText);
it("compte les caractères pour le compteur", testCounter);
it("construit une publication texte du compte actif", testMakePost);

function testValidText() {
  expect(checkTextPost("  Une annonce courte  ")).toEqual({
    ok: true,
    body: "Une annonce courte",
  });
  expect(checkTextPost("a".repeat(textPostLimit)).ok).toBe(true);
  expect(checkTextPost("  " + "a".repeat(textPostLimit) + "  ").ok).toBe(true);
}

function testEmptyText() {
  expect(checkTextPost("   ")).toMatchObject({ ok: false, reason: "empty" });
}

function testLongText() {
  expect(checkTextPost("a".repeat(textPostLimit + 1))).toMatchObject({
    ok: false,
    reason: "too_long",
  });
}

function testCounter() {
  expect(textPostCounter("abc")).toEqual({ length: 3, limit: 500, over: false });
  expect(textPostCounter("a".repeat(501))).toEqual({ length: 501, limit: 500, over: true });
}

function testMakePost() {
  const post = makeTextPost({ body: "Bonjour" }, "a-espoir", "t-new", "2026-12-08T10:00:00");
  expect(post).toEqual(postShape());
}

function postShape() {
  return {
    id: "t-new",
    accountId: "a-espoir",
    body: "Bonjour",
    publishedAt: "2026-12-08T10:00:00",
    likes: "0",
    comments: "0",
  };
}
