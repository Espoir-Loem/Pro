import { useState } from "react";
import type { Comment } from "../types";
import type { SocialState } from "../types/hooks/useSocial";
import type {
  CommentComposerModel,
  CommentComposerResultDraft,
} from "../types/hooks/useCommentPanel";
import { composerProps } from "../utils/commentComposer";
import { sendComment } from "../utils/sendComment";

export function useCommentComposer(videoId: string, social: SocialState): CommentComposerModel {
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const change = (value: string) => changeDraft(setBody, setNotice, value);
  const reset = () => resetDraft(setBody, setReplyTo, setNotice);
  const send = () => sendComment({ videoId, body, replyTo, social, reset, setNotice });
  return commentComposerResult({ body, notice, replyTo, change, send, setReplyTo });
}

function commentComposerResult(draft: CommentComposerResultDraft): CommentComposerModel {
  const { body, notice, replyTo, change, send, setReplyTo } = draft;
  return {
    composer: composerProps({ value: body, notice, replyTo, onChange: change, onSend: send }),
    replyTo,
    reply: setReplyTo,
    cancelReply: () => setReplyTo(null),
  };
}

function changeDraft(
  setBody: (value: string) => void,
  setNotice: (value: string) => void,
  value: string,
): void {
  setBody(value);
  setNotice("");
}

function resetDraft(
  setBody: (value: string) => void,
  setReplyTo: (value: Comment | null) => void,
  setNotice: (value: string) => void,
): void {
  setBody("");
  setReplyTo(null);
  setNotice("Commentaire publié.");
}
