import type { SendCommentDraft } from "../types/hooks/useCommentPanel";
import type { VoiceNote } from "../types/utils/voiceNote";
import { commentLimit } from "./comments";

export function sendComment(draft: SendCommentDraft): void {
  const parentId = draft.replyTo?.id ?? null;
  if (draft.social.addComment(draft.videoId, draft.body, parentId)) return draft.reset();
  draft.setNotice(`Écrivez un commentaire de ${commentLimit} caractères au plus.`);
}

/** Publishes a voice note as a comment, or as a reply to the comment being answered. */
export function sendVoiceComment(draft: SendCommentDraft, note: VoiceNote): void {
  const parentId = draft.replyTo?.id ?? null;
  if (draft.social.addVoiceComment(draft.videoId, note, parentId)) return draft.reset();
  draft.setNotice("La note vocale n'a pas pu être publiée.");
}
