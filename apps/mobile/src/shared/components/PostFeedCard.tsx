import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { TextPost } from "../types";
import type { PostFeedCardProps } from "../types/components/PostFeedCard";
import type { SymbolName } from "../types/components/AppIcon";
import { AppIcon } from "./AppIcon";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";

/** Full-screen feed page of a post: the video page design, only the content changes. */
export function PostFeedCard({ post, height }: PostFeedCardProps) {
  return (
    <View className="bg-[#111318]" style={{ height }}>
      <MediaBlock post={post} />
      <Caption post={post} />
      <SideStats post={post} />
    </View>
  );
}

function MediaBlock({ post }: { post: TextPost }) {
  return (
    <View className="absolute inset-0 items-center justify-center px-6">
      <PostAttachment post={post} />
    </View>
  );
}

function Caption({ post }: { post: TextPost }) {
  return (
    <View className="absolute bottom-6 left-4 right-17">
      <RichText value={post.body} className="text-lg leading-6 font-extrabold text-white" />
      <Text className="mt-0.75 text-sm text-white/80">{formatFeedDate(post.publishedAt)}</Text>
    </View>
  );
}

function SideStats({ post }: { post: TextPost }) {
  return (
    <View className="absolute bottom-7.5 right-3 items-center gap-3">
      <Stat icon="heart" value={post.likes} />
      <Stat icon="message" value={post.comments} />
    </View>
  );
}

function Stat({ icon, value }: { icon: SymbolName; value: string }) {
  return (
    <View className="my-2 items-center justify-center gap-[3px]">
      <AppIcon name={icon} size={34} tintColor="#FFFFFF" />
      <Text className="text-sm font-bold text-white">{value}</Text>
    </View>
  );
}
