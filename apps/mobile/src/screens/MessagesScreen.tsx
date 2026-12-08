import { ScrollView, Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { conversations } from "../shared/data";
import type { Conversation } from "../shared/types";

export function MessagesScreen() {
  return (
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="px-4 pb-8">
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Chat</Text>
      <Text className="mt-[2px] text-[13px] text-muted">Vos échanges professionnels</Text>
      <ConversationList />
    </ScrollView>
  );
}

function ConversationList() {
  return (
    <View className="mt-4 gap-2">
      {conversations.map((conversation) => (
        <ConversationRow key={conversation.id} conversation={conversation} />
      ))}
    </View>
  );
}

function ConversationRow({ conversation }: { conversation: Conversation }) {
  return (
    <View className="flex-row items-center gap-3 rounded-[14px] border border-line bg-surface p-3">
      <Avatar initials={conversation.initials} size={44} />
      <Who conversation={conversation} />
      <Side conversation={conversation} />
    </View>
  );
}

function Who({ conversation }: { conversation: Conversation }) {
  return (
    <View className="flex-1">
      <Text className="text-[14px] font-bold text-ink">{conversation.name}</Text>
      <Text className="mt-[3px] text-[12px] text-muted" numberOfLines={1}>
        {conversation.preview}
      </Text>
    </View>
  );
}

function Side({ conversation }: { conversation: Conversation }) {
  return (
    <View className="items-end gap-[6px]">
      <Text className="text-[11px] text-muted">{conversation.time}</Text>
      <UnreadBadge conversation={conversation} />
    </View>
  );
}

function UnreadBadge({ conversation }: { conversation: Conversation }) {
  if (conversation.unread === 0) return null;
  return (
    <Text className="min-w-[20px] overflow-hidden rounded-full bg-accent px-[6px] py-[2px] text-center text-[11px] font-bold text-surface">
      {conversation.unread}
    </Text>
  );
}
