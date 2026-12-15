import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Avatar } from "../shared/components/Avatar";
import { useApp } from "../shared/hooks/useApp";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import type { Conversation } from "../shared/types";
import type { SocialState } from "../shared/types/hooks/useSocial";
import { SquircleView } from "../shared/components/SquircleView";
import { conversationPath } from "../shared/utils/conversation";
import { colors } from "../shared/utils/theme";

export function MessagesScreen() {
  const { social } = useApp();
  const router = useRouter();
  const onOpen = (id: string) => open(id, social, (path) => router.push(path));
  return <ChatScroll conversations={social.conversations} onOpen={onOpen} />;
}

function open(id: string, social: SocialState, go: (path: string) => void) {
  social.markConversationRead(id);
  go(conversationPath(id));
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
