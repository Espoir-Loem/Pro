import type { Comment, CommentNode } from "../index";

export type CommentThreadProps = {
  node: CommentNode;
  onReply: (comment: Comment) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
};

export type RepliesToggleProps = {
  expanded: boolean;
  count: number;
  onPress: () => void;
};
