import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { TextPost } from "../types";
import type { PostFeedCardProps } from "../types/components/PostFeedCard";
import type { SymbolName } from "../types/components/AppIcon";
import { AppIcon } from "./AppIcon";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";

/** Full-screen feed page of a post: the video page design, only the content changes. */
export function PostFeedCard({ post, author, height }: PostFeedCardProps) {
  return (
    <View className="bg-[#111318]" style={{ height }}>
      <MediaBlock post={post} />
      <Caption post={post} author={author} />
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

function Caption({ post, author }: { post: TextPost; author: string }) {
  return (
    <View className="absolute bottom-3 left-4 right-17">
      <Text className="text-lg font-extrabold text-white">{author}</Text>
      <RichText value={post.body} className="text-base text-white/80" />
      <Text className="mt-0.75 text-sm text-white/80">{formatFeedDate(post.publishedAt)}</Text>
    </View>
  );
}

function SideStats({ post }: { post: TextPost }) {
  return (
    <View className="absolute bottom-4 right-3 items-center gap-3">
      <Stat icon="heart" value={post.likes} />
      <Stat icon="message" value={post.comments} />
    </View>
  );
}

function Stat({ icon, value }: { icon: SymbolName; value: string }) {
  return (
    <View className="items-center justify-center gap-[3px]">
      <AppIcon name={icon} size={34} tintColor="#FFFFFF" />
      <Text className="text-sm font-bold text-white">{value}</Text>
    </View>
  );
}
