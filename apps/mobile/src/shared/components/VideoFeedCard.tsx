import { useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useApp } from "../hooks/useApp";
import { useFeedActionState } from "../hooks/useFeedActionState";
import type { FeedActionControls } from "../types/hooks/useFeedActionState";
import { useShareCaption } from "../hooks/useShareCaption";
import { feedActionPress, feedActions } from "../utils/feedActions";
import type { FeedAction } from "../types/utils/feedActions";
import { commentCount } from "../utils/comments";
import { useSwipeToProfile } from "../hooks/useSwipeToProfile";
import { profilePath } from "../utils/companyProfile";
import { authorNameProps, creatorProfileProps } from "../utils/profileLink";
import { rootProps } from "../utils/videoCard";
import { squircle } from "../utils/squircle";
import { scrim } from "../utils/theme";
import type { Video } from "../types";
import type { SocialState } from "../types/hooks/useSocial";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { CommentsSheet } from "./CommentsSheet";
import { FeedDescription } from "./FeedDescription";
import { FeedMedia, SoundLine } from "./FeedMedia";
import type {
  Props,
  SceneProps,
  VideoFeedContentProps,
  VideoFeedBodyProps,
  CaptionProps,
  SideActionsProps,
  SideActionListProps,
  SideActionProps,
} from "../types/components/VideoFeedCard";

export function VideoFeedCard({ video, height, social, active, warm }: Props) {
  const router = useRouter();
  const { accounts } = useApp();
  const openProfile = () => router.push(profilePath(video.author, accounts.accounts));
  const pan = useSwipeToProfile(openProfile);
  return (
    <View {...rootProps(video, height, pan)}>
      <VideoFeedContent video={video} social={social} active={active} warm={warm} />
    </View>
  );
}

function VideoFeedContent({ video, social, active, warm }: VideoFeedContentProps) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const actions = useFeedActionState();
  return (
    <VideoFeedBody {...{ video, social, active, warm, commentsOpen, setCommentsOpen, actions }} />
  );
}

function VideoFeedBody(props: VideoFeedBodyProps) {
  const { commentsOpen, setCommentsOpen } = props;
  const onOpenComments = () => setCommentsOpen(true);
  const onCloseComments = () => setCommentsOpen(false);
  const scene = { ...props, commentsOpen, onOpenComments, onCloseComments };
  return <VideoFeedScene {...scene} />;
}

function VideoFeedScene(props: SceneProps) {
  const count = commentCount(props.video.comments, props.social.commentsFor(props.video.id).length);
  return (
    <>
      <FeedMedia
        video={props.video}
        active={props.active && !props.commentsOpen}
        warm={props.warm}
      />
      <FeedScrim />
      <VideoFeedOverlay {...props} commentCount={count} />
      <CommentsSheet {...commentsProps(props)} />
    </>
  );
}

function FeedScrim() {
  return (
    <LinearGradient
      colors={scrim.feed}
      className="absolute bottom-0 left-0 right-0 h-72"
      pointerEvents="none"
    />
  );
}

function VideoFeedOverlay(props: SceneProps & { commentCount: string }) {
  const { video, social, actions, onOpenComments, commentCount } = props;
  return (
    <>
      <Caption video={video} social={social} onOpenComments={onOpenComments} />
      <SideActions {...{ video, actions, onOpenComments, commentCount }} />
    </>
  );
}

function commentsProps(props: SceneProps) {
  const visible = props.commentsOpen;
  const { video, social, onCloseComments } = props;
  return { video, social, visible, onClose: onCloseComments };
}

function Caption({ video, social, onOpenComments }: CaptionProps & { social: SocialState }) {
  return (
    <View className="absolute bottom-3 left-4 right-17 gap-0.5">
      <CaptionName video={video} social={social} />
      <CaptionDetails video={video} onOpenComments={onOpenComments} />
      <SoundLine video={video} />
    </View>
  );
}

function CaptionName({ video, social }: { video: Video; social: SocialState }) {
  const router = useRouter();
  const { accounts } = useApp();
  const following = social.following.includes(video.author);
  const onPress = () => router.push(profilePath(video.author, accounts.accounts));
  return (
    <View className="flex-row items-center gap-1.5">
      <Pressable {...authorNameProps(video.author, onPress)}>
        <Text className="shrink text-lg font-extrabold text-white">{video.author}</Text>
      </Pressable>
      <FollowButton following={following} onPress={() => social.toggleFollow(video.author)} />
    </View>
  );
}

function CaptionDetails({ video, onOpenComments }: CaptionProps) {
  return <CaptionDetailsTop video={video} onOpenComments={onOpenComments} />;
}

function CaptionDetailsTop({ video, onOpenComments }: CaptionProps) {
  return (
    <>
      <Text className="text-base text-white/80">{video.trade}</Text>
      <FeedDescription value={video.caption} onOpenComments={onOpenComments} />
    </>
  );
}

function CreatorProfile({ video }: { video: Video }) {
  const router = useRouter();
  const { accounts } = useApp();
  const path = profilePath(video.author, accounts.accounts);
  const account = accounts.accounts.find((item) => item.name === video.author);
  return (
    <Pressable {...creatorProfileProps(video.author, () => router.push(path))}>
      <Avatar seed={video.author} animal={account?.mascot ?? null} size={44} />
    </Pressable>
  );
}

function FollowButton({ following, onPress }: { following: boolean; onPress: () => void }) {
  if (following) return null;
  return (
    <Pressable hitSlop={8} {...followProps(following, onPress)}>
      <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
      <Text className="text-sm font-extrabold text-white">Suivre</Text>
    </Pressable>
  );
}

function followProps(following: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: following ? "Ne plus suivre" : "Suivre",
    accessibilityState: { selected: following },
    onPress,
    className:
      "min-h-[28px] items-center justify-center overflow-hidden rounded-full border border-white/30 px-2",
    style: squircle,
  };
}

function SideActions(props: SideActionsProps) {
  const sharing = useShareCaption();
  return (
    <View className="absolute bottom-4 right-3 items-center gap-3">
      <CreatorProfile video={props.video} />
      <SideActionList {...props} onShare={() => sharing.share(props.video.caption)} />
      <ShareNotice message={sharing.notice} />
    </View>
  );
}

function SideActionList(props: SideActionListProps) {
  const { video, actions, onOpenComments, onShare, commentCount } = props;
  return (
    <>
      {feedActions(video, actions.state, commentCount).map((action) =>
        renderSideAction(action, actions, onOpenComments, onShare),
      )}
    </>
  );
}

function ShareNotice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-xs font-semibold text-white">{message}</Text>;
}

function renderSideAction(
  action: FeedAction,
  actions: FeedActionControls,
  onOpenComments: () => void,
  onShare: () => void,
) {
  const onPress = feedActionPress(action.key, onOpenComments, actions.toggle, onShare);
  return <SideAction key={action.key} action={action} onPress={onPress} />;
}

function SideAction({ action, onPress }: SideActionProps) {
  return (
    <Pressable {...sideActionProps(action, onPress)}>
      <AppIcon name={action.icon} size={34} tintColor="#FFFFFF" />
      {action.value ? <Text className="text-sm font-bold text-white">{action.value}</Text> : null}
    </Pressable>
  );
}

function sideActionProps(action: FeedAction, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    accessibilityState: { selected: action.active },
    hitSlop: 10,
    className: "min-h-11 min-w-11 items-center justify-center gap-[3px]",
    onPress,
  };
}
