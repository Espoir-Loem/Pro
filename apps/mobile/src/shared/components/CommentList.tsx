import { ScrollView, Text, View } from "react-native";
import type { CommentListProps } from "../types/components/CommentList";
import { CommentThread } from "./CommentThread";

export function CommentList({ comments, onReply, onLike }: CommentListProps) {
  if (comments.length === 0) return <EmptyComments />;
  return (
    <ScrollView className="flex-1" contentContainerClassName="gap-1 py-3">
      <View className="gap-4">
        {comments.map((node) => (
          <CommentThread key={node.comment.id} node={node} onReply={onReply} onLike={onLike} />
        ))}
      </View>
    </ScrollView>
  );
}

function EmptyComments() {
  return (
    <View className="flex-1 items-center justify-center px-4 py-8">
      <Text className="text-center text-[13px] text-muted">
        Aucun commentaire affiché pour le moment.
      </Text>
    </View>
  );
}
