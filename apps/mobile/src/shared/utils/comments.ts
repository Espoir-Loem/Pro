import type { Account, Comment, CommentCheck, CommentNode } from "../types";

export const commentLimit = 500;

export function checkComment(raw: string): CommentCheck {
  const body = raw.trim();
  if (body.length === 0) return { ok: false, reason: "empty" };
  if (body.length > commentLimit) return { ok: false, reason: "too_long" };
  return { ok: true, body };
}

export function makeComment(
  body: string,
  videoId: string,
  account: Account,
  meta: { id: string; publishedAt: string },
  parentId: string | null = null,
): Comment {
  return { ...meta, videoId, body, ...commentFields(account, parentId) };
}

function commentFields(account: Account, parentId: string | null) {
  return {
    ...commentIdentity(account),
    parentId,
    likeCount: 0,
    liked: false,
    dislikeCount: 0,
    disliked: false,
  };
}

function commentIdentity(account: Account) {
  return { author: account.name, initials: account.initials, mascot: account.mascot };
}

export function commentsFor(comments: Comment[], videoId: string): Comment[] {
  return comments.filter((comment) => comment.videoId === videoId);
}

export function commentTree(comments: Comment[], videoId: string): CommentNode[] {
  const own = commentsFor(comments, videoId);
  const ids = new Set(own.map((comment) => comment.id));
  return own.filter((comment) => isRoot(comment, ids)).map((comment) => nodeFor(own, comment));
}

export function replyTotal(node: CommentNode): number {
  return node.replies.reduce((total, reply) => total + 1 + replyTotal(reply), 0);
}

export const replyPreviewCount = 10;

export function replyPreview(replies: CommentNode[], showAll = false): CommentNode[] {
  return showAll ? replies : replies.slice(0, replyPreviewCount);
}

export function flattenReplies(replies: CommentNode[]): CommentNode[] {
  return replies.flatMap((reply) => [reply, ...flattenReplies(reply.replies)]);
}

export function toggleCommentLike(comments: Comment[], id: string): Comment[] {
  return comments.map((comment) => (comment.id === id ? withLike(comment) : comment));
}

export function toggleCommentDislike(comments: Comment[], id: string): Comment[] {
  return comments.map((comment) => (comment.id === id ? withDislike(comment) : comment));
}

export function commentCount(base: string, added: number): string {
  const count = Number(base);
  return String((Number.isFinite(count) ? count : 0) + added);
}

function isRoot(comment: Comment, ids: Set<string>): boolean {
  return comment.parentId === null || !ids.has(comment.parentId);
}

function nodeFor(comments: Comment[], comment: Comment): CommentNode {
  return { comment, replies: childReplies(comments, comment.id) };
}

function childReplies(comments: Comment[], parentId: string): CommentNode[] {
  const replies = comments.filter((comment) => comment.parentId === parentId);
  return replies.map((comment) => nodeFor(comments, comment));
}

function withLike(comment: Comment): Comment {
  return withLikeState(comment, !comment.liked);
}

function withLikeState(comment: Comment, liked: boolean): Comment {
  return {
    ...comment,
    liked,
    likeCount: reactionCount(comment.likeCount, liked),
    disliked: liked ? false : comment.disliked,
    dislikeCount:
      comment.disliked && liked ? Math.max(0, comment.dislikeCount - 1) : comment.dislikeCount,
  };
}

function withDislike(comment: Comment): Comment {
  const disliked = !comment.disliked;
  return {
    ...comment,
    disliked,
    dislikeCount: reactionCount(comment.dislikeCount, disliked),
    liked: disliked ? false : comment.liked,
    likeCount: comment.liked && disliked ? Math.max(0, comment.likeCount - 1) : comment.likeCount,
  };
}

function reactionCount(count: number, active: boolean): number {
  return active ? count + 1 : Math.max(0, count - 1);
}
