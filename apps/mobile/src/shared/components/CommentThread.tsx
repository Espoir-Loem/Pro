import { Pressable, Text, View } from "react-native";
import { useToggle } from "../hooks/useToggle";
import { replyTotal } from "../utils/comments";
import type { CommentThreadProps, RepliesToggleProps } from "../types/components/CommentThread";
import { CommentRow } from "./CommentRow";
import { ReplyStack } from "./ReplyStack";

export function CommentThread({ node, onReply, onLike, onDislike }: CommentThreadProps) {
  const expanded = useToggle(false);
  const count = replyTotal(node);
  return (
    <View className="gap-[16px]">
      <CommentRow comment={node.comment} onReply={onReply} onLike={onLike} onDislike={onDislike} />
      {count === 0 ? null : (
        <RepliesToggle expanded={expanded.value} count={count} onPress={expanded.toggle} />
      )}
      {expanded.value ? (
        <ReplyStack node={node} onReply={onReply} onLike={onLike} onDislike={onDislike} />
      ) : null}
    </View>
  );
}

function RepliesToggle({ expanded, count, onPress }: RepliesToggleProps) {
  return (
    <Pressable {...repliesProps(expanded, count, onPress)}>
      <View className="h-[1px] w-8 bg-line" />
      <Text className="text-[12px] font-bold text-muted">{repliesLabel(expanded, count)}</Text>
    </Pressable>
  );
}

function repliesProps(expanded: boolean, count: number, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { expanded },
    accessibilityLabel: repliesLabel(expanded, count),
    onPress,
    className: "ml-[48px] min-h-[44px] flex-row items-center gap-[16px] py-1",
  };
}

function repliesLabel(expanded: boolean, count: number): string {
  if (expanded) return "Masquer les réponses";
  return `Voir ${count} réponse${count > 1 ? "s" : ""}`;
}
