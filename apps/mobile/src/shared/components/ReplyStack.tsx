import { Pressable, Text, View } from "react-native";
import { useToggle } from "../hooks/useToggle";
import { replyPreview, replyPreviewCount } from "../utils/comments";
import type { ReplyStackProps, ShowMoreRepliesProps } from "../types/components/ReplyStack";
import { CommentThread } from "./CommentThread";

export function ReplyStack({ node, onReply, onLike, onDislike }: ReplyStackProps) {
  const shown = useToggle(false);
  const replies = replyPreview(node.replies, shown.value);
  const hasMore = node.replies.length > replyPreviewCount && !shown.value;
  return (
    <View className="ml-[48px] gap-[18px] border-l border-line pl-3">
      {replies.map((reply) => (
        <CommentThread
          key={reply.comment.id}
          node={reply}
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
