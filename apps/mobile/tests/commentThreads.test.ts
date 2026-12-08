import { expect, it } from "vitest";
import {
  commentTree,
  flattenReplies,
  replyPreview,
  replyTotal,
  toggleCommentDislike,
  toggleCommentLike,
} from "../src/shared/utils/comments";
import type { Comment } from "../src/shared/types";

it("imbrique les réponses et les réponses aux réponses", testNestedReplies);
it("ignore les commentaires d'une autre vidéo", testOtherVideo);
it("compte toutes les réponses d'un fil", testReplyTotal);
it("like un commentaire et retire le like", testToggleLike);
it("dislike un commentaire et retire le dislike", testToggleDislike);
it("rend le dislike incompatible avec le like", testLikeDislikeExclusion);
it("affiche d'abord dix sous-commentaires", testReplyPreview);
it("affiche les sous-commentaires dans une pile plate", testFlatReplies);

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

function testToggleDislike() {
  const disliked = toggleCommentDislike(threadComments(), "c2");
  expect(disliked.find((comment) => comment.id === "c2")?.disliked).toBe(true);
  expect(disliked.find((comment) => comment.id === "c2")?.dislikeCount).toBe(1);
  const restored = toggleCommentDislike(disliked, "c2");
  expect(restored.find((comment) => comment.id === "c2")?.disliked).toBe(false);
  expect(restored.find((comment) => comment.id === "c2")?.dislikeCount).toBe(0);
}

function testLikeDislikeExclusion() {
  const liked = toggleCommentLike(threadComments(), "c2");
  const disliked = toggleCommentDislike(liked, "c2");
  expect(disliked.find((comment) => comment.id === "c2")?.liked).toBe(false);
  expect(disliked.find((comment) => comment.id === "c2")?.likeCount).toBe(0);
  expect(disliked.find((comment) => comment.id === "c2")?.disliked).toBe(true);
}

function testReplyPreview() {
  const replies = Array.from({ length: 12 }, (_, index) => ({
    comment: comment(`c${index}`, "c1"),
    replies: [],
  }));
  expect(replyPreview(replies)).toHaveLength(10);
  expect(replyPreview(replies, true)).toHaveLength(12);
  expect(replyPreview(replies)[9]?.comment.id).toBe("c9");
  expect(replyPreview(replies)[10]?.comment.id).toBeUndefined();
}

function testFlatReplies() {
  const tree = commentTree(threadComments(), "v1");
  const root = tree.find((node) => node.comment.id === "c1");
  const replies = flattenReplies(root?.replies ?? []);
  expect(replies.map((node) => node.comment.id)).toEqual(["c2", "c3"]);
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
  dislikeCount: 0,
  disliked: false,
  mascot: null,
};

function comment(id: string, parentId: string | null, videoId = "v1"): Comment {
  return { ...baseComment, id, videoId, parentId };
}
