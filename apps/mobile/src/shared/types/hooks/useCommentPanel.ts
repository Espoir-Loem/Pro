import type { Props as ComposerProps } from "../components/Composer";
import type { Comment, CommentNode } from "../index";
import type { SocialState } from "./useSocial";

export type CommentPanelModel = {
  comments: CommentNode[];
  composer: ComposerProps;
  replyTo: Comment | null;
  reply: (comment: Comment) => void;
  cancelReply: () => void;
  like: (commentId: string) => void;
  dislike: (commentId: string) => void;
};

export type CommentPanelInput = {
  videoId: string;
  social: SocialState;
};

export type CommentComposerModel = Pick<
  CommentPanelModel,
  "composer" | "replyTo" | "reply" | "cancelReply"
>;

export type CommentComposerDraft = {
  value: string;
  notice: string;
  replyTo: Comment | null;
  onChange: (value: string) => void;
  onSend: () => void;
};

export type CommentComposerResultDraft = {
  body: string;
  notice: string;
  replyTo: Comment | null;
  change: (value: string) => void;
  sending: SendCommentDraft;
  setReplyTo: (value: Comment | null) => void;
};

export type SendCommentDraft = {
  videoId: string;
  body: string;
  replyTo: Comment | null;
  social: SocialState;
  reset: () => void;
  setNotice: (value: string) => void;
};
