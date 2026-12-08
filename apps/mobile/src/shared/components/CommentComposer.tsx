import { Pressable, Text, View } from "react-native";
import type {
  CancelReplyProps,
  CommentComposerProps,
  ReplyTargetProps,
} from "../types/components/CommentComposer";
import { Composer } from "./Composer";

export function CommentComposer({ composer, replyTo, onCancelReply }: CommentComposerProps) {
  return (
    <View className="border-t border-line pt-3">
      {replyTo === null ? null : <ReplyTarget comment={replyTo} onCancel={onCancelReply} />}
      <Composer {...composer} />
    </View>
  );
}

function ReplyTarget({ comment, onCancel }: ReplyTargetProps) {
  return (
    <View className="mb-2 flex-row items-center justify-between gap-3 rounded-[10px] bg-canvas px-3 py-2">
      <Text className="flex-1 text-[12px] font-semibold text-muted">
        Répondre à {comment.author}
      </Text>
      <CancelReply onCancel={onCancel} />
    </View>
  );
}

function CancelReply({ onCancel }: CancelReplyProps) {
  return (
    <Pressable {...cancelProps(onCancel)}>
      <Text className="text-[12px] font-bold text-accent-ink">Annuler</Text>
    </Pressable>
  );
}

function cancelProps(onCancel: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Annuler la réponse",
    onPress: onCancel,
    className: "min-h-[44px] min-w-[44px] items-center justify-center",
  };
}
