import { Pressable, Text, View } from "react-native";
import type { Video } from "../types";
import { Avatar } from "./Avatar";
import { VideoPoster } from "./VideoPoster";

type Action = { key: string; label: string; value: string };

export function VideoCard({ video }: { video: Video }) {
  return (
    <View className="mb-4 overflow-hidden rounded-[22px] border border-line bg-surface">
      <VideoPoster video={video} />
      <AuthorLine video={video} />
      <Text className="px-3 pt-2 text-[14px] leading-5 text-ink">{video.caption}</Text>
      <ActionRow video={video} />
    </View>
  );
}

function AuthorLine({ video }: { video: Video }) {
  return (
    <View className="flex-row items-center gap-2 px-3 pt-3">
      <Avatar initials={video.initials} size={36} />
      <Who video={video} />
      <Trade video={video} />
    </View>
  );
}

function Trade({ video }: { video: Video }) {
  return (
    <Text className="rounded-full bg-accent-soft px-2 py-1 text-[11px] font-bold text-accent-ink">
      {video.trade}
    </Text>
  );
}

function Who({ video }: { video: Video }) {
  return (
    <View className="flex-1">
      <Text className="text-[14px] font-bold text-ink">{video.author}</Text>
      <Text className="mt-[1px] text-[12px] text-muted">{video.city}</Text>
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
    <View className="flex-row gap-4 px-3 py-3">
      {actions.map((action) => (
        <Action key={action.key} action={action} />
      ))}
    </View>
  );
}

function Action({ action }: { action: Action }) {
  return (
    <Pressable className="flex-row items-center gap-[5px]">
      <Text className="text-[12px] font-semibold text-muted">{action.label}</Text>
      {action.value ? <Text className="text-[12px] font-bold text-ink">{action.value}</Text> : null}
    </Pressable>
  );
}
