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
import { HatchSeparator } from "./HatchSeparator";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";
import { SquircleView } from "./SquircleView";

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
      <View className="justify-center" style={{ height: height * 0.9 }}>
        <MainCard
          post={post}
          author={author}
          role={role}
          following={following}
          onFollow={onFollow}
        />
        <HatchSeparator />
        <ActionsCard post={post} />
      </View>
    </View>
  );
}

function MainCard(props: Omit<PostFeedCardProps, "height">) {
  const { post, author, role, following, onFollow } = props;
  return (
    <SquircleView radius={26} fill={colors.surface} stroke={colors.line} className="p-1.5">
      <View className="px-3 pt-3 pb-2">
        <DateChip date={post.publishedAt} />
      </View>
      <SquircleView radius={22} fill={colors.accentSoft} className="px-5 pt-4 pb-4">
        <RichText value={post.body} className="text-[16px] leading-[23px] text-ink/65" />
        <TagRow body={post.body} />
      </SquircleView>
      <AuthorRow author={author} role={role} following={following} onFollow={onFollow} />
    </SquircleView>
  );
}

function ActionsCard({ post }: { post: TextPost }) {
  return (
    <SquircleView
      radius={16}
      fill={colors.surface}
      stroke={colors.line}
      className="w-[90%] flex-row items-center gap-4 self-center px-4 py-2.5"
    >
      <ActionRow body={post.body} />
      <View className="flex-1" />
      <Stat icon="heart" value={post.likes} color={colors.muted} size={20} />
      <Stat icon="message" value={post.comments} color={colors.muted} size={20} />
    </SquircleView>
  );
}

function AuthorRow({ author, role, following, onFollow }: AuthorRowProps) {
  const router = useRouter();
  const { accounts } = useApp();
  const open = () => router.push(profilePath(author, accounts.accounts));
  return (
    <View className="flex-row items-center gap-3 px-3 pt-3.5 pb-2">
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
    <View className="flex-row items-center gap-1 rounded-full border border-line bg-canvas px-2 py-0.5">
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
          className="rounded-full border border-ink/20 px-3.5 py-1.5 text-[15px] font-semibold text-ink"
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
    <View className="mt-4 flex-row items-center gap-4">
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
      className="rounded-full bg-ink px-4 py-2"
    >
      <Text className="text-[15px] font-bold text-surface">Suivre</Text>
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

function Stat(props: { icon: SymbolName; value: string; color: string; size?: number }) {
  const { icon, value, color, size = 34 } = props;
  return (
    <View className="items-center justify-center gap-[3px]">
      <AppIcon name={icon} size={size} tintColor={color} />
      <Text className="text-sm font-bold" style={{ color }}>
        {value}
      </Text>
    </View>
  );
}
