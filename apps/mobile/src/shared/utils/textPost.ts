import type { TextPost } from "../types";

export const textPostLimit = 500;

export type TextCheck =
  { ok: true; body: string } | { ok: false; reason: "empty" | "too_long"; length: number };

export function checkTextPost(raw: string): TextCheck {
  const body = raw.trim();
  if (body.length === 0) return { ok: false, reason: "empty", length: 0 };
  if (body.length > textPostLimit) return { ok: false, reason: "too_long", length: body.length };
  return { ok: true, body };
}

export function textPostCounter(raw: string) {
  const length = raw.trim().length;
  return { length, limit: textPostLimit, over: length > textPostLimit };
}

export function makeTextPost(
  body: string,
  accountId: string,
  id: string,
  publishedAt: string,
): TextPost {
  return { id, accountId, body, publishedAt, likes: "0", comments: "0" };
}
