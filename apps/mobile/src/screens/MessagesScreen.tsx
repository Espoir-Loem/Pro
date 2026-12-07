import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "../components/Avatar";
import { conversations } from "../data";
import { colors, radius, space } from "../theme";
import type { Conversation } from "../types";

export function MessagesScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Messages</Text>
      <Text style={styles.subtitle}>Vos échanges professionnels</Text>
      <ConversationList />
    </ScrollView>
  );
}

function ConversationList() {
  return (
    <View style={styles.list}>
      {conversations.map((conversation) => (
        <ConversationRow key={conversation.id} conversation={conversation} />
      ))}
    </View>
  );
}

function ConversationRow({ conversation }: { conversation: Conversation }) {
  return (
    <View style={styles.row}>
      <Avatar initials={conversation.initials} size={44} />
      <Who conversation={conversation} />
      <Side conversation={conversation} />
    </View>
  );
}

function Who({ conversation }: { conversation: Conversation }) {
  return (
    <View style={styles.who}>
      <Text style={styles.name}>{conversation.name}</Text>
      <Text style={styles.preview} numberOfLines={1}>
        {conversation.preview}
      </Text>
    </View>
  );
}

function Side({ conversation }: { conversation: Conversation }) {
  return (
    <View style={styles.side}>
      <Text style={styles.time}>{conversation.time}</Text>
      {conversation.unread > 0 ? <Text style={styles.badge}>{conversation.unread}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
  title: { color: colors.ink, fontSize: 26, fontWeight: "800", marginTop: space.md },
  subtitle: { color: colors.muted, fontSize: 13, marginTop: 2 },
  list: { gap: space.sm, marginTop: space.lg },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: space.md,
  },
  who: { flex: 1 },
  name: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  preview: { color: colors.muted, fontSize: 12, marginTop: 3 },
  side: { alignItems: "flex-end", gap: 6 },
  time: { color: colors.muted, fontSize: 11 },
  badge: {
    color: colors.surface,
    backgroundColor: colors.accent,
    fontSize: 11,
    fontWeight: "700",
    minWidth: 20,
    textAlign: "center",
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: radius.pill,
    overflow: "hidden",
  },
});
