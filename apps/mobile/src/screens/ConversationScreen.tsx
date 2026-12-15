import { useRef } from "react";
import { ScrollView, Text, View } from "react-native";
import type { ScrollViewInstance } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChatBubble } from "../shared/components/ChatBubble";
import { ChatComposer } from "../shared/components/ChatComposer";
import { ChatHeader } from "../shared/components/ChatHeader";
import { KeyboardSpacer } from "../shared/components/KeyboardSpacer";
import { useApp } from "../shared/hooks/useApp";
import { chatRows } from "../shared/utils/conversation";
import { colors } from "../shared/utils/theme";
import type {
  ChatMessagesProps,
  ChatRowViewProps,
  ConversationPageProps,
} from "../shared/types/components/Conversation";

/** Full-screen conversation, as in WhatsApp. */
export function ConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { social } = useApp();
  const conversation = social.conversations.find((item) => item.id === id);
  if (conversation === undefined) {
    return <Text className="p-6 text-base text-muted">Cette conversation n'existe plus.</Text>;
  }
  return <ConversationPage conversation={conversation} social={social} />;
}

function ConversationPage({ conversation, social }: ConversationPageProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="flex-1"
      style={{ backgroundColor: colors.play, paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <ChatHeader conversation={conversation} />
      <ChatMessages messages={social.messagesFor(conversation.id)} />
      <ChatComposer conversationId={conversation.id} social={social} />
      <KeyboardSpacer />
    </View>
  );
}

function ChatMessages({ messages }: ChatMessagesProps) {
  const list = useRef<ScrollViewInstance>(null);
  const toEnd = () => list.current?.scrollToEnd({ animated: true });
  return (
    <ScrollView
      ref={list}
      className="flex-1"
      contentContainerClassName="gap-1.5 px-3 py-3"
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={toEnd}
      onLayout={toEnd}
    >
      {chatRows(messages).map((row) => (
        <ChatRowView key={row.key} row={row} />
      ))}
    </ScrollView>
  );
}

function ChatRowView({ row }: ChatRowViewProps) {
  if (row.kind === "message") return <ChatBubble message={row.message} />;
  return (
    <View className="my-2 items-center">
      <Text className="overflow-hidden rounded-lg bg-surface px-3 py-1 text-xs font-semibold text-muted">
        {row.label}
      </Text>
    </View>
  );
}
