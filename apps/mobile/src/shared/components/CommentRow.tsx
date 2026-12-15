import { Pressable, Text, View } from "react-native";
import { formatCommentDate } from "../utils/feedDate";
import { colors } from "../utils/theme";
import type { Comment } from "../types";
import type { CommentRowProps, ReactionButtonProps } from "../types/components/CommentRow";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { RichText } from "./RichText";
import { VoiceNotePlayer } from "./VoiceNotePlayer";

export function CommentRow({ comment, onReply, onLike, onDislike }: CommentRowProps) {
  return (
    <View className="flex-row gap-[8px]">
      <UserAvatar comment={comment} />
      <CommentBody comment={comment} onReply={onReply} onLike={onLike} onDislike={onDislike} />
    </View>
  );
}

function UserAvatar({ comment }: { comment: Comment }) {
  return <Avatar seed={comment.author} animal={comment.mascot} size={40} />;
}

function CommentBody({ comment, onReply, onLike, onDislike }: CommentRowProps) {
  return (
    <View className="flex-1 gap-[8px]">
      <View>
        <Text className="text-xs font-semibold text-ink/40">{comment.author}</Text>
        {comment.voice === undefined ? (
          <RichText value={comment.body} className="text-base text-ink" />
        ) : (
          <VoiceNotePlayer note={comment.voice} tone="dark" />
        )}
      </View>
      <CommentActions comment={comment} onReply={onReply} onLike={onLike} onDislike={onDislike} />
    </View>
  );
}

function CommentActions({ comment, onReply, onLike, onDislike }: CommentRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-[8px]">
      <View className="flex-row items-center gap-[8px]">
        <Text className="text-sm text-muted">{formatCommentDate(comment.publishedAt)}</Text>
        <Text className="text-sm text-muted">|</Text>
        <ReplyButton comment={comment} onReply={onReply} />
      </View>
      <View className="flex-row items-center gap-[8px]">
        <ReactionButton {...likeReaction(comment, onLike)} />
        <ReactionButton {...dislikeReaction(comment, onDislike)} />
      </View>
    </View>
  );
}

function likeReaction(comment: Comment, onLike: (commentId: string) => void): ReactionButtonProps {
  return {
    active: comment.liked,
    count: comment.likeCount,
    icon: "heart",
    activeIcon: "heart.fill",
    label: "J'aime",
    activeLabel: "Retirer le like",
    tintColor: comment.liked ? colors.warm : colors.muted,
    onPress: () => onLike(comment.id),
  };
}

function dislikeReaction(
  comment: Comment,
  onDislike: (commentId: string) => void,
): ReactionButtonProps {
  return {
    active: comment.disliked,
    count: comment.dislikeCount,
    icon: "hand.thumbsdown",
    activeIcon: "hand.thumbsdown.fill",
    label: "Je n'aime pas",
    activeLabel: "Retirer le dislike",
    tintColor: comment.disliked ? colors.accent : colors.muted,
    onPress: () => onDislike(comment.id),
  };
}

function ReactionButton(props: ReactionButtonProps) {
  return (
    <Pressable {...reactionProps(props)}>
      <AppIcon
        name={props.active ? props.activeIcon : props.icon}
        size={22}
        tintColor={props.tintColor}
      />
      <Text className="text-xs font-semibold text-muted">{props.count}</Text>
    </Pressable>
  );
}

function reactionProps(props: ReactionButtonProps) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { selected: props.active },
    accessibilityLabel: props.active ? props.activeLabel : props.label,
    onPress: props.onPress,
    className: "my-2 flex-row items-center justify-center gap-1 px-1",
  };
}

function ReplyButton({ comment, onReply }: Pick<CommentRowProps, "comment" | "onReply">) {
  return (
    <Pressable {...replyProps(comment, onReply)}>
      <Text className="text-sm font-bold text-muted">Répondre</Text>
    </Pressable>
  );
}

function replyProps(comment: Comment, onReply: (comment: Comment) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `Répondre à ${comment.author}`,
    onPress: () => onReply(comment),
    className: "my-2 items-center justify-center",
  };
}
