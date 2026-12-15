import { Pressable, Text, View } from "react-native";
import { useAnimatedToggle } from "../hooks/useAnimatedToggle";
import { replyTotal } from "../utils/comments";
import { parentRailClass } from "../utils/replyRail";
import type {
  CommentThreadProps,
  ParentRowProps,
  RepliesToggleProps,
} from "../types/components/CommentThread";
import { CommentRow } from "./CommentRow";
import { ReplyBranch } from "./ReplyBranch";
import { ReplyStack } from "./ReplyStack";

export function CommentThread({ node, onReply, onLike, onDislike }: CommentThreadProps) {
  const expanded = useAnimatedToggle(false);
  const count = replyTotal(node);
  return (
    <View className="gap-[8px]">
      <ParentRow hasReplies={count > 0}>
        <CommentRow
          comment={node.comment}
          onReply={onReply}
          onLike={onLike}
          onDislike={onDislike}
        />
      </ParentRow>
      {expanded.value ? (
        <ReplyStack node={node} onReply={onReply} onLike={onLike} onDislike={onDislike} />
      ) : null}
      {count === 0 ? null : (
        <RepliesToggle expanded={expanded.value} count={count} onPress={expanded.toggle} />
      )}
    </View>
  );
}

function ParentRow({ hasReplies, children }: ParentRowProps) {
  const rail = parentRailClass(hasReplies);
  return (
    <View>
      {rail === null ? null : <View className={rail} />}
      {children}
    </View>
  );
}

function RepliesToggle({ expanded, count, onPress }: RepliesToggleProps) {
  return (
    <ReplyBranch last>
      <Pressable {...repliesProps(expanded, count, onPress)}>
        <Text className="text-sm font-bold text-muted">{repliesLabel(expanded, count)}</Text>
      </Pressable>
    </ReplyBranch>
  );
}

function repliesProps(expanded: boolean, count: number, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { expanded },
    accessibilityLabel: repliesLabel(expanded, count),
    onPress,
    className: "h-10 justify-center self-start",
  };
}

function repliesLabel(expanded: boolean, count: number): string {
  if (expanded) return "Masquer les réponses";
  return `Voir ${count} réponse${count > 1 ? "s" : ""}`;
}
