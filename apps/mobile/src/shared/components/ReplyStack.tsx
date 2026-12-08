import { View } from "react-native";
import type { ReplyStackProps } from "../types/components/ReplyStack";
import { CommentThread } from "./CommentThread";

export function ReplyStack({ node, onReply, onLike, onDislike }: ReplyStackProps) {
  return (
    <View className="ml-[48px] gap-[16px] border-l border-line pl-3">
      {node.replies.map((reply) => (
        <CommentThread
          key={reply.comment.id}
          node={reply}
          onReply={onReply}
          onLike={onLike}
          onDislike={onDislike}
        />
      ))}
    </View>
  );
}
