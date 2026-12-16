import { Text, View } from "react-native";
import { tagsOf } from "../utils/feedEntries";
import { formatFeedDate } from "../utils/feedDate";
import { colors } from "../utils/theme";
import type { TextPost } from "../types";
import type { PostFeedCardProps } from "../types/components/PostFeedCard";
import type { SymbolName } from "../types/components/AppIcon";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";

/** Full-screen feed page of a post: LinkedIn card for text, video page design for media. */
export function PostFeedCard({ post, author, height }: PostFeedCardProps) {
  if (post.attachment === undefined)
    return <TextOnlyCard post={post} author={author} height={height} />;
  return (
    <View className="bg-[#111318]" style={{ height }}>
      <MediaBlock post={post} />
      <Caption post={post} author={author} />
      <SideStats post={post} />
    </View>
  );
}

function TextOnlyCard({ post, author, height }: PostFeedCardProps) {
  return (
    <View className="justify-center bg-[#111318] px-4" style={{ height }}>
      <View className="gap-4 rounded-2xl bg-surface p-5">
        <AuthorRow author={author} date={post.publishedAt} />
        <RichText value={post.body} className="text-base leading-6 text-ink" />
        <TagRow body={post.body} />
        <PostFooter post={post} />
      </View>
    </View>
  );
}

function AuthorRow({ author, date }: { author: string; date: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <Avatar seed={author} animal={null} size={44} />
      <View className="flex-1">
        <Text className="text-base font-extrabold text-ink">{author}</Text>
        <Text className="text-xs text-muted">{formatFeedDate(date)}</Text>
      </View>
    </View>
  );
}

function TagRow({ body }: { body: string }) {
  const tags = tagsOf(body);
  if (tags.length === 0) return null;
  return (
    <View className="flex-row flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Text key={tag} className="rounded-full bg-accentSoft px-2 py-0.5 text-xs font-bold text-accentInk">
          #{tag}
        </Text>
      ))}
    </View>
  );
}

function PostFooter({ post }: { post: TextPost }) {
  return (
    <View className="flex-row items-center gap-6 border-t border-line pt-2">
      <Stat icon="heart" value={post.likes} color={colors.muted} />
      <Stat icon="message" value={post.comments} color={colors.muted} />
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
      <Stat icon="heart" value={post.likes} color="#FFFFFF" />
      <Stat icon="message" value={post.comments} color="#FFFFFF" />
    </View>
  );
}

function Stat({ icon, value, color }: { icon: SymbolName; value: string; color: string }) {
  return (
    <View className="items-center justify-center gap-[3px]">
      <AppIcon name={icon} size={34} tintColor={color} />
      <Text className="text-sm font-bold" style={{ color }}>
        {value}
      </Text>
    </View>
  );
}
