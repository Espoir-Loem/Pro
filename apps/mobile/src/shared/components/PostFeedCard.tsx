import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useApp } from "../hooks/useApp";
import { useFeedActionState } from "../hooks/useFeedActionState";
import { useShareCaption } from "../hooks/useShareCaption";
import { commentCount } from "../utils/comments";
import { profilePath } from "../utils/companyProfile";
import { feedActionPress, feedActions } from "../utils/feedActions";
import { formatFeedDate } from "../utils/feedDate";
import { authorNameProps, creatorProfileProps } from "../utils/profileLink";
import { squircle } from "../utils/squircle";
import { postAsVideo } from "../utils/postVideo";
import type { TextPost } from "../types";
import type { PostFeedCardProps } from "../types/components/PostFeedCard";
import type { FeedAction } from "../types/utils/feedActions";
import type {
  PostSceneProps,
  PostMediaProps,
  PostCaptionProps,
  PostSideProps,
} from "../types/components/PostFeedCard";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { CommentsSheet } from "./CommentsSheet";
import { FeedDescription } from "./FeedDescription";
import { PdfPager } from "./PdfPager";
import { PostPhotos } from "./PostPhotos";
import { PostPoll } from "./PostPoll";
import { RichText } from "./RichText";

export function PostFeedCard(props: PostFeedCardProps) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const actions = useFeedActionState();
  return (
    <PostScene
      {...props}
      commentsOpen={commentsOpen}
      onOpen={() => setCommentsOpen(true)}
      onClose={() => setCommentsOpen(false)}
      actions={actions}
    />
  );
}

function PostScene(props: PostSceneProps) {
  return (
    <View className="bg-[#111318]" style={{ height: props.height }}>
      <PostMedia post={props.post} height={props.height} />
      <PostShade post={props.post} />
      <PostCaption
        post={props.post}
        author={props.author}
        following={props.following}
        onFollow={props.onFollow}
        onOpen={props.onOpen}
      />
      <PostSide
        post={props.post}
        author={props.author}
        social={props.social}
        actions={props.actions}
        onOpen={props.onOpen}
      />
      <CommentsSheet
        video={postAsVideo(props.post, props.author)}
        social={props.social}
        visible={props.commentsOpen}
        onClose={props.onClose}
      />
    </View>
  );
}

function PostMedia({ post, height }: PostMediaProps) {
  const attachment = post.attachment;
  if (!attachment) return <TextHero body={post.body} />;
  if (attachment.kind === "photo") return <PostPhotos photos={attachment.photos} height={height} />;
  if (attachment.kind === "poll") return <PollHero post={post} options={attachment.options} />;
  return <PdfPager document={attachment.document} height={height} />;
}

function TextHero({ body }: { body: string }) {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <RichText
        value={body}
        className="text-center text-[22px] leading-[32px] font-semibold text-white"
      />
    </View>
  );
}

function PollHero({ post, options }: { post: TextPost; options: string[] }) {
  return (
    <View className="flex-1 justify-center px-6">
      <PostPoll post={post} options={options} />
    </View>
  );
}

function PostShade({ post }: { post: TextPost }) {
  if (!post.attachment) return null;
  return <View className="absolute top-0 right-0 bottom-0 left-0 bg-[rgba(0,0,0,0.18)]" />;
}

function PostCaption({ post, author, following, onFollow, onOpen }: PostCaptionProps) {
  return (
    <View className="absolute bottom-3 left-4 right-17">
      <CaptionName author={author} following={following} onFollow={onFollow} />
      <CaptionBody post={post} onOpen={onOpen} />
      <Text className="mt-0.75 text-sm text-white/80">{formatFeedDate(post.publishedAt)}</Text>
    </View>
  );
}

function CaptionName(props: { author: string; following: boolean; onFollow: () => void }) {
  const router = useRouter();
  const { accounts } = useApp();
  const onPress = () => router.push(profilePath(props.author, accounts.accounts));
  return (
    <View className="flex-row items-center gap-1.5">
      <Pressable {...authorNameProps(props.author, onPress)}>
        <Text className="shrink text-lg font-extrabold text-white">{props.author}</Text>
      </Pressable>
      <FollowPill following={props.following} onPress={props.onFollow} />
    </View>
  );
}

function CaptionBody({ post, onOpen }: { post: TextPost; onOpen: () => void }) {
  if (!post.attachment) return null;
  return <FeedDescription value={post.body} onOpenComments={onOpen} />;
}

function FollowPill({ following, onPress }: { following: boolean; onPress: () => void }) {
  if (following) return null;
  return (
    <Pressable
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Suivre"
      onPress={onPress}
      className="min-h-[28px] items-center justify-center overflow-hidden rounded-full border border-white/30 px-2"
      style={squircle}
    >
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
      <Text className="text-sm font-extrabold text-white">Suivre</Text>
    </Pressable>
  );
}

function PostSide(props: PostSideProps) {
  const sharing = useShareCaption();
  const count = commentCount(props.post.comments, props.social.commentsFor(props.post.id).length);
  return (
    <View className="absolute bottom-4 right-3 items-center gap-3">
      <CreatorProfile name={props.author} />
      {feedActions(props.post, props.actions.state, count).map((action) => (
        <SideAction
          key={action.key}
          action={action}
          onPress={feedActionPress(action.key, props.onOpen, props.actions.toggle, () =>
            sharing.share(props.post.body),
          )}
        />
      ))}
      {sharing.notice.length > 0 ? (
        <Text className="text-xs font-semibold text-white">{sharing.notice}</Text>
      ) : null}
    </View>
  );
}

function CreatorProfile({ name }: { name: string }) {
  const router = useRouter();
  const { accounts } = useApp();
  const path = profilePath(name, accounts.accounts);
  const account = accounts.accounts.find((item) => item.name === name);
  return (
    <Pressable {...creatorProfileProps(name, () => router.push(path))}>
      <Avatar seed={name} animal={account?.mascot ?? null} size={44} />
    </Pressable>
  );
}

function SideAction({ action, onPress }: { action: FeedAction; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={action.label}
      accessibilityState={{ selected: action.active }}
      className="min-h-11 min-w-11 items-center justify-center gap-[3px]"
      onPress={onPress}
    >
      <AppIcon name={action.icon} size={34} tintColor="#FFFFFF" />
      {action.value ? <Text className="text-sm font-bold text-white">{action.value}</Text> : null}
    </Pressable>
  );
}
