import type { Comment, CommentNode } from "../index";

export type ShowMoreRepliesProps = {
  onPress: () => void;
};

export type ReplyStackProps = {
  node: CommentNode;
  onReply: (comment: Comment) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
};
