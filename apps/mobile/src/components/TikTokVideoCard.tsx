import { Bookmark, Heart, MessageCircle, Play, Share2 } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Video } from "../types";
import { Avatar } from "./Avatar";

type Props = { video: Video; height: number };
type Action = { key: string; icon: LucideIcon; label: string; value: string };

export function TikTokVideoCard({ video, height }: Props) {
  return (
    <View style={[styles.page, { height, backgroundColor: video.posterDeep }]}>
      <Media video={video} />
      <Caption video={video} />
      <SideActions video={video} />
    </View>
  );
}

function Media({ video }: { video: Video }) {
  return (
    <>
      <View style={[styles.media, { backgroundColor: video.poster }]} />
      <View style={styles.scrim} />
      <PlayButton />
    </>
  );
}

function PlayButton() {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Lire" style={styles.play}>
      <Play color="#FFFFFF" fill="rgba(255,255,255,0.16)" size={52} strokeWidth={1.5} />
    </Pressable>
  );
}

function Caption({ video }: { video: Video }) {
  return (
    <View style={styles.caption}>
      <Author video={video} />
      <CaptionText video={video} />
    </View>
  );
}

function Author({ video }: { video: Video }) {
  return (
    <View style={styles.author}>
      <Avatar initials={video.initials} size={34} />
      <Text style={styles.authorName}>{video.author}</Text>
      <Text style={styles.duration}>{video.duration}</Text>
    </View>
  );
}

function CaptionText({ video }: { video: Video }) {
  return (
    <>
      <Text style={styles.captionText}>{video.caption}</Text>
      <Text style={styles.meta}>
        {video.trade}, {video.city}
      </Text>
    </>
  );
}

function SideActions({ video }: { video: Video }) {
  return (
    <View style={styles.side}>
      {actions(video).map((action) => (
        <SideAction key={action.key} action={action} />
      ))}
    </View>
  );
}

function actions(video: Video): Action[] {
  return [
    { key: "like", icon: Heart, label: "J'aime", value: video.likes },
    { key: "comment", icon: MessageCircle, label: "Commenter", value: video.comments },
    { key: "save", icon: Bookmark, label: "Sauvegarder", value: "" },
    { key: "share", icon: Share2, label: "Partager", value: "" },
  ];
}

function SideAction({ action }: { action: Action }) {
  return (
    <Pressable {...sideActionProps(action)}>
      <SideContent action={action} />
    </Pressable>
  );
}

function sideActionProps(action: Action) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    style: styles.sideButton,
  };
}

function SideContent({ action }: { action: Action }) {
  const Icon = action.icon;
  return (
    <>
      <Icon color="#FFFFFF" size={30} strokeWidth={1.8} />
      {action.value ? <Text style={styles.sideValue}>{action.value}</Text> : null}
    </>
  );
}

const absolute = { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 };

const styles = StyleSheet.create({
  page: { width: "100%", overflow: "hidden", backgroundColor: "#111318" },
  media: { ...absolute },
  scrim: { ...absolute, backgroundColor: "rgba(0,0,0,0.12)" },
  play: { ...absolute, alignItems: "center", justifyContent: "center" },
  caption: { position: "absolute", left: 16, right: 68, bottom: 24 },
  author: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 10 },
  authorName: { color: "#FFFFFF", fontSize: 15, fontWeight: "800", flexShrink: 1 },
  duration: { color: "#FFFFFF", fontSize: 11, fontWeight: "700", marginLeft: "auto" },
  captionText: { color: "#FFFFFF", fontSize: 14, lineHeight: 20 },
  meta: { color: "rgba(255,255,255,0.82)", fontSize: 12, marginTop: 6 },
  side: { position: "absolute", right: 12, bottom: 30, alignItems: "center", gap: 18 },
  sideButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    minWidth: 44,
    gap: 3,
  },
  sideValue: { color: "#FFFFFF", fontSize: 11, fontWeight: "700" },
});
