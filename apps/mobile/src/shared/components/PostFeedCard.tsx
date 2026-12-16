import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useApp } from "../hooks/useApp";
import { useShareCaption } from "../hooks/useShareCaption";
import { useToggle } from "../hooks/useToggle";
import { profilePath } from "../utils/companyProfile";
import { formatFeedDate } from "../utils/feedDate";
import { tagsOf } from "../utils/feedEntries";
import { colors } from "../utils/theme";
import type { TextPost } from "../types";
import type {
  ActionRowProps,
  AuthorRowProps,
  DateChipProps,
  FollowButtonProps,
  IconButtonProps,
  PostFeedCardProps,
} from "../types/components/PostFeedCard";
import type { SymbolName } from "../types/components/AppIcon";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";

/** Full-screen feed page of a post: LinkedIn card for text, video page design for media. */
export function PostFeedCard(props: PostFeedCardProps) {
  if (props.post.attachment === undefined) return <TextOnlyCard {...props} />;
  return (
    <View className="bg-[#111318]" style={{ height: props.height }}>
      <MediaBlock post={props.post} />
      <Caption post={props.post} author={props.author} />
      <SideStats post={props.post} />
    </View>
  );
}

function TextOnlyCard({ post, author, role, following, onFollow, height }: PostFeedCardProps) {
  return (
    <View className="justify-center bg-[#111318] px-4" style={{ height }}>
      <View className="gap-4 rounded-2xl bg-surface p-5" style={{ height: height * 0.7 }}>
        <AuthorRow author={author} role={role} following={following} onFollow={onFollow} />
        <DateChip date={post.publishedAt} />
        <RichText value={post.body} className="text-base leading-6 text-ink" />
        <TagRow body={post.body} />
        <ActionRow body={post.body} />
        <PostFooter post={post} />
      </View>
    </View>
  );
}

function AuthorRow({ author, role, following, onFollow }: AuthorRowProps) {
  const router = useRouter();
  const { accounts } = useApp();
  const open = () => router.push(profilePath(author, accounts.accounts));
  return (
    <View className="flex-row items-center gap-3">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Profil de ${author}`}
        onPress={open}
        className="flex-1 flex-row items-center gap-3"
      >
        <Avatar seed={author} animal={null} size={44} />
        <View className="flex-1">
          <Text className="text-base font-extrabold text-ink">{author}</Text>
          <Text className="text-xs text-muted">{role}</Text>
        </View>
      </Pressable>
      {following ? null : <FollowButton onPress={onFollow} />}
    </View>
  );
}

function DateChip({ date }: DateChipProps) {
  return (
    <View className="flex-row items-center gap-1 self-start rounded-full border border-line bg-canvas px-2 py-0.5">
      <AppIcon name="calendar" size={12} tintColor={colors.muted} />
      <Text className="text-xs font-semibold text-muted">{formatFeedDate(date)}</Text>
    </View>
  );
}

function TagRow({ body }: { body: string }) {
  const tags = tagsOf(body);
  if (tags.length === 0) return null;
  return (
    <View className="flex-row flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Text
          key={tag}
          className="rounded-full bg-accentSoft px-2 py-0.5 text-xs font-bold text-accentInk"
        >
          #{tag}
        </Text>
      ))}
    </View>
  );
}

function ActionRow({ body }: ActionRowProps) {
  const sharing = useShareCaption();
  const saved = useToggle(false);
  return (
    <View className="flex-row items-center gap-4">
      <IconButton icon="square.and.arrow.up" label="Partager" onPress={() => sharing.share(body)} />
      <IconButton
        icon={saved.value ? "bookmark.fill" : "bookmark"}
        label="Favori"
        onPress={saved.toggle}
      />
      {sharing.notice.length > 0 ? (
        <Text className="flex-1 text-xs text-muted">{sharing.notice}</Text>
      ) : null}
    </View>
  );
}

function FollowButton({ onPress }: FollowButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Suivre"
      onPress={onPress}
      className="rounded-full bg-accent px-3 py-1"
    >
      <Text className="text-xs font-extrabold text-surface">Suivre</Text>
    </Pressable>
  );
}

function IconButton({ icon, label, onPress }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="h-8 w-8 items-center justify-center rounded-full bg-canvas"
    >
      <AppIcon name={icon} size={18} tintColor={colors.ink} />
    </Pressable>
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
