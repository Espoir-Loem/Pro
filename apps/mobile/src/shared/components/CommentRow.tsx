import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import { colors } from "../utils/theme";
import type { Comment } from "../types";
import type { CommentRowProps } from "../types/components/CommentRow";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { RichText } from "./RichText";

export function CommentRow({ comment, onReply, onLike }: CommentRowProps) {
  return (
    <View className="flex-row gap-3">
      <UserAvatar comment={comment} />
      <CommentBody comment={comment} onReply={onReply} />
      <LikeButton comment={comment} onLike={onLike} />
    </View>
  );
}

function UserAvatar({ comment }: { comment: Comment }) {
  return <Avatar seed={comment.author} animal={comment.mascot} size={36} />;
}

function CommentBody({ comment, onReply }: Pick<CommentRowProps, "comment" | "onReply">) {
  return (
    <View className="flex-1 gap-1">
      <View className="flex-row items-center gap-2">
        <Text className="flex-shrink text-[12px] font-bold text-ink">{comment.author}</Text>
        <Text className="text-[11px] text-muted">{formatFeedDate(comment.publishedAt)}</Text>
      </View>
      <RichText value={comment.body} className="text-[14px] leading-[19px] text-ink" />
      <ReplyButton comment={comment} onReply={onReply} />
    </View>
  );
}

function ReplyButton({ comment, onReply }: Pick<CommentRowProps, "comment" | "onReply">) {
  return (
    <Pressable {...replyProps(comment, onReply)}>
      <Text className="text-[12px] font-bold text-muted">Répondre</Text>
    </Pressable>
  );
}

function replyProps(comment: Comment, onReply: (comment: Comment) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `Répondre à ${comment.author}`,
    onPress: () => onReply(comment),
    className: "mt-1 min-h-[44px] self-start py-1",
  };
}

function LikeButton({ comment, onLike }: Pick<CommentRowProps, "comment" | "onLike">) {
  return (
    <Pressable {...likeProps(comment, onLike)}>
      <AppIcon
        name={comment.liked ? "heart.fill" : "heart"}
        size={18}
        tintColor={likeColor(comment)}
      />
      <Text className="text-[11px] font-semibold text-muted">{comment.likeCount}</Text>
    </Pressable>
  );
}

function likeProps(comment: Comment, onLike: (commentId: string) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { selected: comment.liked },
    accessibilityLabel: comment.liked ? "Retirer le like" : "J'aime",
    onPress: () => onLike(comment.id),
    className: "min-h-[44px] min-w-[44px] items-center justify-center gap-1 px-1",
  };
}

function likeColor(comment: Comment): string {
  return comment.liked ? colors.warm : colors.muted;
}
