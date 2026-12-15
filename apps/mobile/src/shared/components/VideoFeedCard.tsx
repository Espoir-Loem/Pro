import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import type { VideoPlayer } from "expo-video";
import { videoSources } from "../data/videoSources";
import { Pressable, Text, View } from "react-native";
import { useApp } from "../hooks/useApp";
import { useFeedActionState } from "../hooks/useFeedActionState";
import type { FeedActionControls } from "../types/hooks/useFeedActionState";
import { useShareCaption } from "../hooks/useShareCaption";
import { useToggle } from "../hooks/useToggle";
import { feedActionPress, feedActions } from "../utils/feedActions";
import type { FeedAction } from "../types/utils/feedActions";
import { commentCount } from "../utils/comments";
import { useSwipeToProfile } from "../hooks/useSwipeToProfile";
import { profilePath } from "../utils/companyProfile";
import { authorNameProps, creatorProfileProps } from "../utils/profileLink";
import { rootProps } from "../utils/videoCard";
import { filteredSource } from "../utils/filters";
import { formatDateAndCity } from "../utils/feedDate";
import { squircle } from "../utils/squircle";
import type { Video } from "../types";
import type { SocialState } from "../types/hooks/useSocial";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { CommentsSheet } from "./CommentsSheet";
import { FeedDescription } from "./FeedDescription";
import { FilteredVideo } from "./FilteredVideo";
import type {
  VideoPictureProps,
  Props,
  SceneProps,
  VideoFeedBodyProps,
  CaptionProps,
  SideActionsProps,
  SideActionListProps,
  SideActionProps,
} from "../types/components/VideoFeedCard";

export function VideoFeedCard({ video, height, social }: Props) {
  const router = useRouter();
  const { accounts } = useApp();
  const openProfile = () => router.push(profilePath(video.author, accounts.accounts));
  const pan = useSwipeToProfile(openProfile);
  return (
    <View {...rootProps(video, height, pan)}>
      <VideoFeedContent video={video} social={social} />
    </View>
  );
}

function VideoFeedContent({ video, social }: { video: Video; social: SocialState }) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const actions = useFeedActionState();
  return <VideoFeedBody {...{ video, social, commentsOpen, setCommentsOpen, actions }} />;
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
      <Media video={props.video} />
      <VideoFeedOverlay {...props} commentCount={count} />
      <CommentsSheet {...commentsProps(props)} />
    </>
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

function Media({ video }: { video: Video }) {
  const source = videoSources[video.id];
  const filteredUri = filteredSource(source, video.filter);
  const player = useVideoPlayer(filteredUri === null ? (source ?? null) : null, setupPlayer);
  const playing = useToggle(true);
  const toggle = () => {
    if (playing.value) player.pause();
    else player.play();
    playing.toggle();
  };
  useEffect(() => {
    player.play();
  }, [player]);
  return (
    <>
      <Picture video={video} player={player} uri={filteredUri} paused={!playing.value} />
      <Scrim />
      <PlayButton playing={playing.value} onPress={toggle} />
    </>
  );
}

function Picture({ video, player, uri, paused }: VideoPictureProps) {
  if (uri !== null)
    return <FilteredVideo uri={uri} filter={video.filter ?? "none"} paused={paused} />;
  if (videoSources[video.id] === undefined) return <Poster video={video} />;
  return <Player player={player} />;
}

function setupPlayer(player: VideoPlayer) {
  player.loop = true;
  player.muted = true;
}

function Player({ player }: { player: VideoPlayer }) {
  return (
    <VideoView player={player} style={playerStyle} contentFit="cover" nativeControls={false} />
  );
}

const playerStyle = { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 };

function Poster({ video }: { video: Video }) {
  return (
    <View
      className="absolute top-0 right-0 bottom-0 left-0"
      style={{ backgroundColor: video.poster }}
    />
  );
}

function Scrim() {
  return <View className="absolute top-0 right-0 bottom-0 left-0 bg-[rgba(0,0,0,0.12)]" />;
}

function PlayButton({ playing, onPress }: { playing: boolean; onPress: () => void }) {
  return (
    <Pressable {...playProps(playing, onPress)}>
      {playing ? null : <AppIcon name="play" size={56} tintColor="#FFFFFF" />}
    </Pressable>
  );
}

function playProps(playing: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: playing ? "Mettre en pause" : "Lire",
    onPress,
    className: "absolute top-0 right-0 bottom-0 left-0 items-center justify-center",
  };
}

function Caption({ video, social, onOpenComments }: CaptionProps & { social: SocialState }) {
  return (
    <View className="absolute bottom-6 left-4 right-[68px]">
      <CaptionName video={video} social={social} />
      <CaptionDetails video={video} onOpenComments={onOpenComments} />
    </View>
  );
}

function CaptionName({ video, social }: { video: Video; social: SocialState }) {
  const router = useRouter();
  const { accounts } = useApp();
  const following = social.following.includes(video.author);
  const onPress = () => router.push(profilePath(video.author, accounts.accounts));
  return (
    <View className="flex-row items-center gap-[6px]">
      <Pressable {...authorNameProps(video.author, onPress)}>
        <Text className="flex-shrink text-lg font-extrabold text-white">{video.author}</Text>
      </Pressable>
      <FollowButton following={following} onPress={() => social.toggleFollow(video.author)} />
    </View>
  );
}

function CaptionDetails({ video, onOpenComments }: CaptionProps) {
  return (
    <>
      <CaptionDetailsTop video={video} onOpenComments={onOpenComments} />
      <CaptionDetailsBottom video={video} />
    </>
  );
}

function CaptionDetailsTop({ video, onOpenComments }: CaptionProps) {
  return (
    <>
      <Text className="mt-[3px] text-sm text-white/80">{video.trade}</Text>
      <FeedDescription value={video.caption} onOpenComments={onOpenComments} />
    </>
  );
}

function CaptionDetailsBottom({ video }: { video: Video }) {
  return (
    <Text className="mt-[3px] text-sm text-white/80">
      {formatDateAndCity(video.publishedAt, video.city)}
    </Text>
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
  return (
    <Pressable hitSlop={8} {...followProps(following, onPress)}>
      <Text className="text-sm font-extrabold text-white">{following ? "Suivi" : "Suivre"}</Text>
    </Pressable>
  );
}

function followProps(following: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: following ? "Ne plus suivre" : "Suivre",
    accessibilityState: { selected: following },
    onPress,
    className: "min-h-[28px] items-center justify-center rounded-full border border-white/30 px-2",
    style: squircle,
  };
}

function SideActions(props: SideActionsProps) {
  const sharing = useShareCaption();
  return (
    <View className="absolute bottom-[30px] right-3 items-center gap-[12px]">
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
    className: "my-2 items-center justify-center gap-[3px]",
    onPress,
  };
}
