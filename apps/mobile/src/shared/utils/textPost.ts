import type { PostInput, TextPost } from "../types";
import type { TextCheck, TextCounter } from "../types/utils/textPost";

export const textPostLimit = 500;

export function checkTextPost(raw: string): TextCheck {
  const body = raw.trim();
  if (body.length === 0) return { ok: false, reason: "empty", length: 0 };
  if (body.length > textPostLimit) return { ok: false, reason: "too_long", length: body.length };
  return { ok: true, body };
}

export function textPostCounter(raw: string): TextCounter {
  const length = raw.trim().length;
  return { length, limit: textPostLimit, over: length > textPostLimit };
}

/** Post of the account, with its photo, poll or document when there is one. */
export function makeTextPost(
  input: PostInput,
  accountId: string,
  id: string,
  publishedAt: string,
): TextPost {
  return { id, accountId, ...input, publishedAt, likes: "0", comments: "0" };
}
