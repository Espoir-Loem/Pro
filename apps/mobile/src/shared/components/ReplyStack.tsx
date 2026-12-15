import { Pressable, Text, View } from "react-native";
import { useAnimatedToggle } from "../hooks/useAnimatedToggle";
import { flattenReplies, replyPreview, replyPreviewCount } from "../utils/comments";
import type { CommentRowProps } from "../types/components/CommentRow";
import type { ReplyStackProps, ShowMoreRepliesProps } from "../types/components/ReplyStack";
import { CommentRow } from "./CommentRow";
import { ReplyBranch } from "./ReplyBranch";

export function ReplyStack({ node, onReply, onLike, onDislike }: ReplyStackProps) {
  const shown = useAnimatedToggle(false);
  const allReplies = flattenReplies(node.replies);
  const replies = replyPreview(allReplies, shown.value);
  const hasMore = allReplies.length > replyPreviewCount && !shown.value;
  return (
    <View className="gap-[8px]">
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
    <ReplyBranch last={false}>
      <CommentRow {...props} />
    </ReplyBranch>
  );
}

function ShowMoreReplies({ onPress }: ShowMoreRepliesProps) {
  return (
    <ReplyBranch last={false}>
      <Pressable {...showMoreProps(onPress)}>
        <Text className="text-sm font-bold text-muted">Voir plus</Text>
      </Pressable>
    </ReplyBranch>
  );
}

function showMoreProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Voir plus",
    onPress,
    className: "h-10 justify-center self-start",
  };
}
