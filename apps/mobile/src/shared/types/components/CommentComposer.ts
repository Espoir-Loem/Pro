import type { Props as ComposerProps } from "./Composer";
import type { Comment } from "../index";

export type CommentComposerProps = {
  composer: ComposerProps;
  replyTo: Comment | null;
  onCancelReply: () => void;
};

export type ReplyTargetProps = { comment: Comment; onCancel: () => void };

export type CancelReplyProps = { onCancel: () => void };
