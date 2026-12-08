import { Pressable, Text, View } from "react-native";
import { useAnimatedToggle } from "../hooks/useAnimatedToggle";
import { replyTotal } from "../utils/comments";
import type { CommentThreadProps, RepliesToggleProps } from "../types/components/CommentThread";
import { CommentRow } from "./CommentRow";
import { ReplyStack } from "./ReplyStack";

export function CommentThread({ node, onReply, onLike, onDislike }: CommentThreadProps) {
  const expanded = useAnimatedToggle(false);
  const count = replyTotal(node);
  return (
    <View className="gap-[8px]">
      <CommentRow comment={node.comment} onReply={onReply} onLike={onLike} onDislike={onDislike} />
      {expanded.value ? (
        <ReplyStack node={node} onReply={onReply} onLike={onLike} onDislike={onDislike} />
      ) : null}
      {count === 0 ? null : (
        <RepliesToggle expanded={expanded.value} count={count} onPress={expanded.toggle} />
      )}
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
    className: "min-h-[44px] flex-row items-center gap-[8px] py-1",
  };
}

function repliesLabel(expanded: boolean, count: number): string {
  if (expanded) return "Masquer les réponses";
  return `Voir ${count} réponse${count > 1 ? "s" : ""}`;
}
