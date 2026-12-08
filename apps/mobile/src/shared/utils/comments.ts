import type { Account, Comment, CommentCheck } from "../types";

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
): Comment {
  return { ...meta, videoId, author: account.name, initials: account.initials, body };
}

export function commentsFor(comments: Comment[], videoId: string): Comment[] {
  return comments.filter((comment) => comment.videoId === videoId);
}

export function commentCount(base: string, added: number): string {
  const count = Number(base);
  return String((Number.isFinite(count) ? count : 0) + added);
}
