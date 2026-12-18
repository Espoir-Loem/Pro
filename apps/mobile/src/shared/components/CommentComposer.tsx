import { Pressable, Text, View } from "react-native";
import type {
  CancelReplyProps,
  CommentComposerProps,
  ReplyTargetProps,
} from "../types/components/CommentComposer";
import { useApp } from "../hooks/useApp";
import { Avatar } from "./Avatar";
import { Composer } from "./Composer";

export function CommentComposer({ composer, replyTo, onCancelReply }: CommentComposerProps) {
  return (
    <View className="border-t border-line pt-1">
      {replyTo === null ? null : <ReplyTarget comment={replyTo} onCancel={onCancelReply} />}
      <Composer {...composer} leading={<ComposerAvatar />} />
    </View>
  );
}

function ComposerAvatar() {
  const { accounts } = useApp();
  const account = accounts.activeAccount;
  return <Avatar seed={account.name} animal={account.mascot} size={36} />;
}

function ReplyTarget({ comment, onCancel }: ReplyTargetProps) {
  return (
    <View className="flex-row items-center justify-between gap-3 px-1">
      <Text className="flex-1 text-sm font-semibold text-muted">Répondre à {comment.author}</Text>
      <CancelReply onCancel={onCancel} />
    </View>
  );
}

function CancelReply({ onCancel }: CancelReplyProps) {
  return (
    <Pressable {...cancelProps(onCancel)}>
      <Text className="text-sm font-bold text-accent-ink">Annuler</Text>
    </Pressable>
  );
}

function cancelProps(onCancel: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Annuler la réponse",
    onPress: onCancel,
    hitSlop: 10,
    className: "my-2 items-center justify-center",
  };
}
