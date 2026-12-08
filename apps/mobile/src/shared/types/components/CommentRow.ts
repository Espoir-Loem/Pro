import type { Comment } from "../index";
import type { SymbolName } from "./AppIcon";

export type ReactionButtonProps = {
  active: boolean;
  count: number;
  icon: SymbolName;
  activeIcon: SymbolName;
  label: string;
  activeLabel: string;
  tintColor: string;
  onPress: () => void;
};

export type CommentRowProps = {
  comment: Comment;
  onReply: (comment: Comment) => void;
  onLike: (commentId: string) => void;
  onDislike: (commentId: string) => void;
};
