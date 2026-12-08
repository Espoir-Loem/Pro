import type { Comment, CommentNode } from "../index";

export type CommentListProps = {
  comments: CommentNode[];
  onReply: (comment: Comment) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
};
