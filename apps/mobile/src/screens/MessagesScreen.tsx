import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { ConversationSheet } from "../shared/components/ConversationSheet";
import { useApp } from "../shared/hooks/useApp";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import type { Conversation } from "../shared/types";
import type { SocialState } from "../shared/types/hooks/useSocial";
import { SquircleView } from "../shared/components/SquircleView";
import { colors } from "../shared/utils/theme";

export function MessagesScreen() {
  const { social } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = social.conversations.find((item) => item.id === selectedId) ?? null;
  const onOpen = (id: string) => open(id, social, setSelectedId);
  return (
    <>
      <ChatScroll conversations={social.conversations} onOpen={onOpen} />
      <ConversationSheet {...sheetProps(selected, social, () => setSelectedId(null))} />
    </>
  );
}

function open(id: string, social: SocialState, setSelectedId: (id: string) => void) {
  social.markConversationRead(id);
  setSelectedId(id);
}

function sheetProps(selected: Conversation | null, social: SocialState, onClose: () => void) {
  const messages = selected === null ? [] : social.messagesFor(selected.id);
  const onSend = (body: string) => selected !== null && social.sendMessage(selected.id, body);
  return { conversation: selected, messages, onSend, onClose };
}

function ChatScroll({
  conversations,
  onOpen,
}: {
  conversations: Conversation[];
  onOpen: (id: string) => void;
}) {
  return (
    <ScreenScroll>
      <Text className="mt-3 text-3xl font-extrabold text-ink">Chat</Text>
      <Text className="mt-[2px] text-base text-muted">Vos échanges professionnels</Text>
      <ConversationList conversations={conversations} onOpen={onOpen} />
    </ScreenScroll>
  );
}

function ConversationList({
  conversations,
  onOpen,
}: {
  conversations: Conversation[];
  onOpen: (id: string) => void;
}) {
  return (
    <View className="mt-4 gap-2">
      {conversations.map((conversation) => (
        <ConversationRow key={conversation.id} conversation={conversation} onOpen={onOpen} />
      ))}
    </View>
  );
}

function ConversationRow({
  conversation,
  onOpen,
}: {
  conversation: Conversation;
  onOpen: (id: string) => void;
}) {
  return (
    <Pressable {...rowProps(conversation, onOpen)}>
      <SquircleView
        radius={14}
        fill={colors.surface}
        stroke={colors.line}
        className="flex-row items-center gap-3 p-3"
      >
        <Avatar seed={conversation.name} size={44} />
        <Who conversation={conversation} />
        <Side conversation={conversation} />
      </SquircleView>
    </Pressable>
  );
}

function rowProps(conversation: Conversation, onOpen: (id: string) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Ouvrir la conversation avec " + conversation.name,
    onPress: () => onOpen(conversation.id),
  };
}

function Who({ conversation }: { conversation: Conversation }) {
  return (
    <View className="flex-1">
      <Text className="text-base font-bold text-ink">{conversation.name}</Text>
      <Text className="mt-[3px] text-sm text-muted" numberOfLines={1}>
        {conversation.preview}
      </Text>
    </View>
  );
}

function Side({ conversation }: { conversation: Conversation }) {
  return (
    <View className="items-end gap-[6px]">
      <Text className="text-sm text-muted">{conversation.time}</Text>
      <UnreadBadge conversation={conversation} />
    </View>
  );
}

function UnreadBadge({ conversation }: { conversation: Conversation }) {
  if (conversation.unread === 0) return null;
  return (
    <Text className="min-w-[20px] overflow-hidden rounded-full bg-accent px-[6px] py-[2px] text-center text-sm font-bold text-surface">
      {conversation.unread}
    </Text>
  );
}
