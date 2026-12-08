import { Pressable, Text, View } from "react-native";
import { useAnimatedToggle } from "../hooks/useAnimatedToggle";
import { flattenReplies, replyPreview, replyPreviewCount } from "../utils/comments";
import type { CommentRowProps } from "../types/components/CommentRow";
import type { ReplyStackProps, ShowMoreRepliesProps } from "../types/components/ReplyStack";
import { CommentRow } from "./CommentRow";

export function ReplyStack({ node, onReply, onLike, onDislike }: ReplyStackProps) {
  const shown = useAnimatedToggle(false);
  const allReplies = flattenReplies(node.replies);
  const replies = replyPreview(allReplies, shown.value);
  const hasMore = allReplies.length > replyPreviewCount && !shown.value;
  return (
    <View className="ml-2 gap-[8px]">
      {replies.map((reply) => (
        <ReplyItem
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

function ReplyItem(props: CommentRowProps) {
  return (
    <View className="flex-row">
      <ReplyConnector />
      <View className="flex-1">
        <CommentRow {...props} />
      </View>
    </View>
  );
}

function ReplyConnector() {
  return (
    <View className="mt-[16px] h-[24px] w-[24px] rounded-bl-[24px] border-b border-l border-line" />
  );
}

function ShowMoreReplies({ onPress }: ShowMoreRepliesProps) {
  return (
    <Pressable {...showMoreProps(onPress)}>
      <Text className="text-sm font-bold text-muted">Voir plus</Text>
    </Pressable>
  );
}

function showMoreProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Voir plus",
    onPress,
    className: "my-2",
  };
}
