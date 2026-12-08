import { KeyboardAvoidingView } from "react-native";
import { useCommentPanel } from "../hooks/useCommentPanel";
import type { Props } from "../types/components/CommentPanel";
import { CommentComposer } from "./CommentComposer";
import { CommentList } from "./CommentList";

export function CommentPanel({ video, social }: Props) {
  const panel = useCommentPanel({ videoId: video.id, social });
  return (
    <KeyboardAvoidingView className="flex-1" behavior="padding">
      <CommentList
        comments={panel.comments}
        onReply={panel.reply}
        onLike={panel.like}
        onDislike={panel.dislike}
      />
      <CommentComposer
        composer={panel.composer}
        replyTo={panel.replyTo}
        onCancelReply={panel.cancelReply}
      />
    </KeyboardAvoidingView>
  );
}
