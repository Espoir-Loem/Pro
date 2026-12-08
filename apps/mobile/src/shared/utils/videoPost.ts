import type { Account, CaptionCheck, Video, VideoInput } from "../types";

export const captionLimit = 2000;

export function checkVideoCaption(raw: string): CaptionCheck {
  const caption = raw.trim();
  if (caption.length === 0) return { ok: false, reason: "empty" };
  if (caption.length > captionLimit) return { ok: false, reason: "too_long" };
  return { ok: true, caption };
}

export function captionCounter(raw: string) {
  const length = raw.trim().length;
  return { length, limit: captionLimit, over: length > captionLimit };
}

export function makeVideo(
  input: VideoInput,
  account: Account,
  id: string,
  publishedAt: string,
): Video {
  const base = { ...input, caption: input.caption.trim(), ...authorFields(account) };
  return { ...base, ...metaFields(id, publishedAt) };
}

function authorFields(account: Account) {
  return {
    author: account.name,
    initials: account.initials,
    trade: account.trade,
    city: account.city,
  };
}

function metaFields(id: string, publishedAt: string) {
  return { id, publishedAt, duration: "0:00", likes: "0", comments: "0" };
}
