import type { Comment } from "../index";

export type CommentRowProps = {
  comment: Comment;
  onReply: (comment: Comment) => void;
  onLike: (commentId: string) => void;
};
