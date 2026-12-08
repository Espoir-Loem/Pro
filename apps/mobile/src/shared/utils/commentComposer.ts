import type { Props as ComposerProps } from "../types/components/Composer";
import type { CommentComposerDraft } from "../types/hooks/useCommentPanel";
import { checkComment, commentLimit } from "./comments";

export function composerProps(draft: CommentComposerDraft): ComposerProps {
  return {
    value: draft.value,
    notice: draft.notice,
    onChange: draft.onChange,
    onSend: draft.onSend,
    ...composerOptions(draft),
  };
}

function composerOptions(
  draft: CommentComposerDraft,
): Pick<ComposerProps, "limit" | "valid" | "placeholder"> {
  return {
    limit: commentLimit,
    valid: checkComment(draft.value).ok,
    placeholder: placeholder(draft.replyTo?.author),
  };
}

function placeholder(author: string | undefined): string {
  return author === undefined ? "Votre commentaire" : `Répondre à ${author}`;
}
