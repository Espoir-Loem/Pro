import { useState } from "react";
import type { Comment } from "../types";
import type { SocialState } from "../types/hooks/useSocial";
import type {
  CommentComposerModel,
  CommentComposerResultDraft,
  SendCommentDraft,
} from "../types/hooks/useCommentPanel";
import { composerProps } from "../utils/commentComposer";
import { sendComment, sendVoiceComment } from "../utils/sendComment";
import type { VoiceNote } from "../types/utils/voiceNote";

export function useCommentComposer(videoId: string, social: SocialState): CommentComposerModel {
  const [body, setBody] = useState("");
  const [notice, setNotice] = useState("");
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const change = (value: string) => changeDraft(setBody, setNotice, value);
  const reset = () => resetDraft(setBody, setReplyTo, setNotice);
  const sending = { videoId, body, replyTo, social, reset, setNotice };
  return commentComposerResult({ body, notice, replyTo, change, sending, setReplyTo });
}

function commentComposerResult(draft: CommentComposerResultDraft): CommentComposerModel {
  const { replyTo, sending, setReplyTo } = draft;
  return {
    composer: commentComposer(draft, sending),
    replyTo,
    reply: setReplyTo,
    cancelReply: () => setReplyTo(null),
  };
}

function commentComposer(draft: CommentComposerResultDraft, sending: SendCommentDraft) {
  const { body, notice, replyTo, change } = draft;
  const onSend = () => sendComment(sending);
  const text = composerProps({ value: body, notice, replyTo, onChange: change, onSend });
  return { ...text, onVoice: (note: VoiceNote) => sendVoiceComment(sending, note) };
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
