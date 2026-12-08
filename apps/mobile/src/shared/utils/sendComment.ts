import type { SendCommentDraft } from "../types/hooks/useCommentPanel";
import { commentLimit } from "./comments";

export function sendComment(draft: SendCommentDraft): void {
  const parentId = draft.replyTo?.id ?? null;
  if (draft.social.addComment(draft.videoId, draft.body, parentId)) return draft.reset();
  draft.setNotice(`Écrivez un commentaire de ${commentLimit} caractères au plus.`);
}
