import { expect, it } from "vitest";
import { commentTree, replyTotal, toggleCommentLike } from "../src/shared/utils/comments";
import type { Comment } from "../src/shared/types";

it("imbrique les réponses et les réponses aux réponses", testNestedReplies);
it("ignore les commentaires d'une autre vidéo", testOtherVideo);
it("compte toutes les réponses d'un fil", testReplyTotal);
it("like un commentaire et retire le like", testToggleLike);

function testNestedReplies() {
  const tree = commentTree(threadComments(), "v1");
  const root = tree.find((node) => node.comment.id === "c1");
  expect(root?.replies.map((node) => node.comment.id)).toEqual(["c2"]);
  expect(root?.replies[0]?.replies.map((node) => node.comment.id)).toEqual(["c3"]);
}

function testOtherVideo() {
  expect(commentTree(threadComments(), "v2").map((node) => node.comment.id)).toEqual(["c4"]);
}

function testReplyTotal() {
  const root = commentTree(threadComments(), "v1").find((node) => node.comment.id === "c1");
  expect(root === undefined ? 0 : replyTotal(root)).toBe(2);
}

function testToggleLike() {
  const liked = toggleCommentLike(threadComments(), "c2");
  expect(liked.find((comment) => comment.id === "c2")?.liked).toBe(true);
  expect(liked.find((comment) => comment.id === "c2")?.likeCount).toBe(1);
  const unliked = toggleCommentLike(liked, "c2");
  expect(unliked.find((comment) => comment.id === "c2")?.liked).toBe(false);
  expect(unliked.find((comment) => comment.id === "c2")?.likeCount).toBe(0);
}

function threadComments(): Comment[] {
  return [comment("c1", null), comment("c2", "c1"), comment("c3", "c2"), comment("c4", null, "v2")];
}

const baseComment = {
  author: "Test",
  initials: "T",
  body: "Texte",
  publishedAt: "2026-12-08T10:00:00",
  likeCount: 0,
  liked: false,
  mascot: null,
};

function comment(id: string, parentId: string | null, videoId = "v1"): Comment {
  return { ...baseComment, id, videoId, parentId };
}
