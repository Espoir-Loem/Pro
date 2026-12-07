import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, space } from "../theme";
import type { Video } from "../types";
import { Avatar } from "./Avatar";
import { VideoPoster } from "./VideoPoster";

type Action = { key: string; label: string; value: string };

export function VideoCard({ video }: { video: Video }) {
  return (
    <View style={styles.card}>
      <VideoPoster video={video} />
      <AuthorLine video={video} />
      <Text style={styles.caption}>{video.caption}</Text>
      <ActionRow video={video} />
    </View>
  );
}

function AuthorLine({ video }: { video: Video }) {
  return (
    <View style={styles.author}>
      <Avatar initials={video.initials} size={36} />
      <Who video={video} />
      <Text style={styles.trade}>{video.trade}</Text>
    </View>
  );
}

function Who({ video }: { video: Video }) {
  return (
    <View style={styles.who}>
      <Text style={styles.name}>{video.author}</Text>
      <Text style={styles.place}>{video.city}</Text>
    </View>
  );
}

function ActionRow({ video }: { video: Video }) {
  const actions: Action[] = [
    { key: "like", label: "J'aime", value: video.likes },
    { key: "comment", label: "Commenter", value: video.comments },
    { key: "save", label: "Sauvegarder", value: "" },
  ];
  return <Actions actions={actions} />;
}

function Actions({ actions }: { actions: Action[] }) {
  return (
    <View style={styles.actions}>
      {actions.map((action) => (
        <Action key={action.key} action={action} />
      ))}
    </View>
  );
}

function Action({ action }: { action: Action }) {
  return (
    <Pressable style={styles.action}>
      <Text style={styles.actionLabel}>{action.label}</Text>
      {action.value ? <Text style={styles.actionValue}>{action.value}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: "hidden",
    marginBottom: space.lg,
  },
  author: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingHorizontal: space.md,
    paddingTop: space.md,
  },
  who: { flex: 1 },
  name: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  place: { color: colors.muted, fontSize: 12, marginTop: 1 },
  trade: {
    color: colors.accentInk,
    backgroundColor: colors.accentSoft,
    fontSize: 11,
    fontWeight: "700",
    paddingVertical: 4,
    paddingHorizontal: space.sm,
    borderRadius: radius.pill,
  },
  caption: {
    color: colors.ink,
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: space.md,
    paddingTop: space.sm,
  },
  actions: {
    flexDirection: "row",
    gap: space.lg,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
  },
  action: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionLabel: { color: colors.muted, fontSize: 12, fontWeight: "600" },
  actionValue: { color: colors.ink, fontSize: 12, fontWeight: "700" },
});
