import { documentMeta } from "./mediaPost";
import { pollEndLabel } from "./pollPost";
import type { TextPost } from "../types";

const kindLabels = { photo: "Photo", poll: "Sondage", document: "Document" } as const;

/** Tag of a post in the organization feed: its attachment kind, or "Texte". */
export function postKindLabel(post: TextPost): string {
  return post.attachment ? kindLabels[post.attachment.kind] : "Texte";
}

/** Photo tile size: one photo fills the width, several share two columns. */
export function photoTileClass(count: number): string {
  return count === 1 ? "aspect-[4/3] w-full" : "aspect-square w-[49%]";
}

/** Line under a poll: closing time. */
export function pollFooter(post: TextPost, now: Date): string {
  if (post.attachment?.kind !== "poll") return "";
  return `0 vote · ${pollEndLabel(post.publishedAt, post.attachment.days, now)}`;
}

/** Spoken summary of a document attachment. */
export function documentSummary(post: TextPost): string {
  if (post.attachment?.kind !== "document") return "";
  return `${post.attachment.document.title}, ${documentMeta(post.attachment.document)}`;
}
