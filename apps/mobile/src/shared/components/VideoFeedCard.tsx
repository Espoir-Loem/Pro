import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useFeedActionState } from "../hooks/useFeedActionState";
import { useShareCaption } from "../hooks/useShareCaption";
import { useToggle } from "../hooks/useToggle";
import { feedActionPress, feedActions } from "../utils/feedActions";
import type { FeedAction } from "../utils/feedActions";
import { formatDateAndCity } from "../utils/feedDate";
import { squircle } from "../utils/squircle";
import type { Video } from "../types";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";
import { CommentsSheet } from "./CommentsSheet";
import { FeedDescription } from "./FeedDescription";

type Props = { video: Video; height: number };

export function VideoFeedCard({ video, height }: Props) {
  return (
    <View
      className="w-full overflow-hidden bg-[#111318]"
      style={{ height, backgroundColor: video.posterDeep }}
    >
      <VideoFeedContent video={video} />
    </View>
  );
}

function VideoFeedContent({ video }: { video: Video }) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const actions = useFeedActionState();
  return <VideoFeedBody {...{ video, commentsOpen, setCommentsOpen, actions }} />;
}

function VideoFeedBody({ video, commentsOpen, setCommentsOpen, actions }: VideoFeedBodyProps) {
  const onOpenComments = () => setCommentsOpen(true);
  const onCloseComments = () => setCommentsOpen(false);
  return <VideoFeedScene {...{ video, commentsOpen, onOpenComments, onCloseComments, actions }} />;
}

function VideoFeedScene(props: SceneProps) {
  return (
    <>
      <Media video={props.video} />
      <VideoFeedOverlay {...props} />
      <CommentsSheet {...commentsProps(props)} />
    </>
  );
}

function VideoFeedOverlay(props: SceneProps) {
  const { video, actions, onOpenComments } = props;
  return (
    <>
      <Caption video={video} onOpenComments={onOpenComments} />
      <SideActions video={video} actions={actions} onOpenComments={onOpenComments} />
    </>
  );
}

function commentsProps(props: SceneProps) {
  const visible = props.commentsOpen;
  return { video: props.video, visible, onClose: props.onCloseComments };
}

type SceneProps = {
  video: Video;
  commentsOpen: boolean;
  onOpenComments: () => void;
  onCloseComments: () => void;
  actions: ActionState;
};

type ActionState = ReturnType<typeof useFeedActionState>;

type VideoFeedBodyProps = {
  video: Video;
  commentsOpen: boolean;
  setCommentsOpen: (open: boolean) => void;
  actions: ActionState;
};

function Media({ video }: { video: Video }) {
  const playing = useToggle();
  return (
    <>
      <Poster video={video} />
      <Scrim />
      <PlayButton playing={playing.value} onPress={playing.toggle} />
    </>
  );
}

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
      <AppIcon name={playing ? "pause" : "play"} size={52} tintColor="#FFFFFF" />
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

function Caption({ video, onOpenComments }: CaptionProps) {
  return (
    <View className="absolute bottom-6 left-4 right-[68px]">
      <CaptionName video={video} />
      <CaptionDetails video={video} onOpenComments={onOpenComments} />
    </View>
  );
}

type CaptionProps = { video: Video; onOpenComments: () => void };

function CaptionName({ video }: { video: Video }) {
  return (
    <View className="flex-row items-center gap-[6px]">
      <Text className="flex-shrink text-[15px] font-extrabold text-white">{video.author}</Text>
      <FollowButton />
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
      <Text className="mt-[3px] text-[12px] text-white/80">{video.trade}</Text>
      <FeedDescription value={video.caption} onOpenComments={onOpenComments} />
    </>
  );
}

function CaptionDetailsBottom({ video }: { video: Video }) {
  return (
    <Text className="mt-[3px] text-[12px] text-white/80">
      {formatDateAndCity(video.publishedAt, video.city)}
    </Text>
  );
}

function CreatorProfile({ video }: { video: Video }) {
  return (
    <View className="relative h-11 w-11 overflow-visible rounded-full border border-white/30">
      <Avatar initials={video.initials} size={44} tone="warm" />
    </View>
  );
}

function FollowButton() {
  const following = useToggle();
  return (
    <Pressable hitSlop={8} {...followProps(following.value, following.toggle)}>
      <Text className="text-[11px] font-extrabold text-white">
        {following.value ? "Suivi" : "Suivre"}
      </Text>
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

type SideActionsProps = { video: Video; actions: ActionState; onOpenComments: () => void };
type SideActionListProps = SideActionsProps & { onShare: () => void };

function SideActionList({ video, actions, onOpenComments, onShare }: SideActionListProps) {
  return (
    <>
      {feedActions(video, actions.state).map((action) =>
        renderSideAction(action, actions, onOpenComments, onShare),
      )}
    </>
  );
}

function ShareNotice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[10px] font-semibold text-white">{message}</Text>;
}

function renderSideAction(
  action: FeedAction,
  actions: ActionState,
  onOpenComments: () => void,
  onShare: () => void,
) {
  const onPress = feedActionPress(action.key, onOpenComments, actions.toggle, onShare);
  return <SideAction key={action.key} action={action} onPress={onPress} />;
}

function SideAction({ action, onPress }: SideActionProps) {
  return (
    <Pressable {...sideActionProps(action, onPress)}>
      <AppIcon name={action.icon} size={30} tintColor="#FFFFFF" />
      {action.value ? (
        <Text className="text-[11px] font-bold text-white">{action.value}</Text>
      ) : null}
    </Pressable>
  );
}

type SideActionProps = { action: FeedAction; onPress: () => void };

function sideActionProps(action: FeedAction, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    accessibilityState: { selected: action.active },
    className: "min-h-[44px] min-w-[44px] items-center justify-center gap-[3px]",
    onPress,
  };
}
