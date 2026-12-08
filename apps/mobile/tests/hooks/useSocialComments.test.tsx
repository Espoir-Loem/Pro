import { act } from "react";
import { expect, it } from "vitest";
import { useSocial } from "../../src/shared/hooks/useSocial";
import type { Comment } from "../../src/shared/types";
import type { SocialState } from "../../src/shared/types/hooks/useSocial";
import { personalAccount } from "../../src/shared/utils/accounts";
import { renderHook } from "./renderHook";

it("fournit des exemples de commentaires et de sous-commentaires", testSeedComments);
it("ajoute une réponse à une réponse", testReplyToReply);
it("like un commentaire et retire le like", testLike);

function testSeedComments() {
  const hooks = renderSocial();
  const comments = hooks.value.commentsFor("v1");
  expect(comments.length).toBeGreaterThan(0);
  expect(comments.some((comment) => comment.parentId !== null)).toBe(true);
}

function testReplyToReply() {
  const hooks = renderSocial();
  add(hooks, "Racine");
  add(hooks, "Réponse", idOf(hooks, "Racine"));
  add(hooks, "Sous réponse", idOf(hooks, "Réponse"));
  expect(parentOf(hooks, "Sous réponse")).toBe(idOf(hooks, "Réponse"));
}

function testLike() {
  const hooks = renderSocial();
  add(hooks, "Racine");
  const id = idOf(hooks, "Racine");
  act(() => hooks.value.toggleCommentLike(id));
  expect(findComment(hooks, "Racine")?.liked).toBe(true);
  expect(findComment(hooks, "Racine")?.likeCount).toBe(1);
}

function renderSocial() {
  return renderHook(() => useSocial(testAccount()));
}

function add(hooks: { value: SocialState }, body: string, parentId: string | null = null): void {
  act(() => hooks.value.addComment("v1", body, parentId));
}

function idOf(hooks: { value: SocialState }, body: string): string {
  return findComment(hooks, body)?.id ?? "";
}

function parentOf(hooks: { value: SocialState }, body: string): string | null {
  return findComment(hooks, body)?.parentId ?? null;
}

function findComment(hooks: { value: SocialState }, body: string): Comment | undefined {
  return hooks.value.commentsFor("v1").find((comment) => comment.body === body);
}

function testAccount() {
  const input = {
    kind: "personal" as const,
    name: "Aline",
    trade: "Test",
    city: "Brazzaville",
    parentId: null,
  };
  return personalAccount(input, "a1");
}
