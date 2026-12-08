import { Pressable, Text, View } from "react-native";
import { useAnimatedToggle } from "../hooks/useAnimatedToggle";
import { flattenReplies, replyPreview, replyPreviewCount } from "../utils/comments";
import type { ReplyStackProps, ShowMoreRepliesProps } from "../types/components/ReplyStack";
import { CommentRow } from "./CommentRow";

export function ReplyStack({ node, onReply, onLike, onDislike }: ReplyStackProps) {
  const shown = useAnimatedToggle(false);
  const allReplies = flattenReplies(node.replies);
  const replies = replyPreview(allReplies, shown.value);
  const hasMore = allReplies.length > replyPreviewCount && !shown.value;
  return (
    <View className="gap-[8px]">
      {replies.map((reply) => (
        <CommentRow
          key={reply.comment.id}
          comment={reply.comment}
          onReply={onReply}
          onLike={onLike}
          onDislike={onDislike}
        />
      ))}
      {hasMore ? <ShowMoreReplies onPress={shown.toggle} /> : null}
    </View>
  );
}

function ShowMoreReplies({ onPress }: ShowMoreRepliesProps) {
  return (
    <Pressable {...showMoreProps(onPress)}>
      <Text className="text-[12px] font-bold text-muted">Voir plus</Text>
    </Pressable>
  );
}

function showMoreProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Voir plus",
    onPress,
    className: "min-h-[44px]",
  };
}
