import { useState } from "react";
import { Pressable, Text, View } from "react-native";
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
  return <VideoFeedBody {...{ video, commentsOpen, setCommentsOpen }} />;
}

function VideoFeedBody({ video, commentsOpen, setCommentsOpen }: VideoFeedBodyProps) {
  const onOpenComments = () => setCommentsOpen(true);
  const onCloseComments = () => setCommentsOpen(false);
  return <VideoFeedScene {...{ video, commentsOpen, onOpenComments, onCloseComments }} />;
}

function VideoFeedScene({ video, commentsOpen, onOpenComments, onCloseComments }: SceneProps) {
  return (
    <>
      <Media video={video} />
      <Caption video={video} onOpenComments={onOpenComments} />
      <SideActions video={video} onOpenComments={onOpenComments} />
      <CommentsSheet video={video} visible={commentsOpen} onClose={onCloseComments} />
    </>
  );
}

type SceneProps = {
  video: Video;
  commentsOpen: boolean;
  onOpenComments: () => void;
  onCloseComments: () => void;
};

type VideoFeedBodyProps = {
  video: Video;
  commentsOpen: boolean;
  setCommentsOpen: (open: boolean) => void;
};

function Media({ video }: { video: Video }) {
  return (
    <>
      <Poster video={video} />
      <Scrim />
      <PlayButton />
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

function PlayButton() {
  return (
    <Pressable {...playProps}>
      <AppIcon name="play" size={52} tintColor="#FFFFFF" />
    </Pressable>
  );
}

const playProps = {
  accessibilityRole: "button" as const,
  accessibilityLabel: "Lire",
  className: "absolute top-0 right-0 bottom-0 left-0 items-center justify-center",
};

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
    <View className="relative h-11 w-11 overflow-visible">
      <Pressable {...creatorProfileProps}>
        <Avatar initials={video.initials} size={44} tone="warm" />
      </Pressable>
    </View>
  );
}

const creatorProfileProps = {
  accessibilityRole: "button" as const,
  accessibilityLabel: "Profil créateur",
  className:
    "h-11 w-11 items-center justify-center overflow-visible rounded-full border border-white/30",
  style: squircle,
};

function FollowButton() {
  const [following, setFollowing] = useState(false);
  return (
    <Pressable hitSlop={8} {...followProps(following, setFollowing)}>
      <Text className="text-[11px] font-extrabold text-white">Se connecter</Text>
    </Pressable>
  );
}

function followProps(following: boolean, setFollowing: (value: boolean) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Se connecter",
    accessibilityState: { selected: following },
    onPress: () => setFollowing(!following),
    className: "min-h-[28px] items-center justify-center rounded-full border border-white/30 px-2",
    style: squircle,
  };
}

function SideActions({ video, onOpenComments }: SideActionsProps) {
  return (
    <View className="absolute bottom-[30px] right-3 items-center gap-[12px]">
      <CreatorProfile video={video} />
      <SideActionList video={video} onOpenComments={onOpenComments} />
    </View>
  );
}

type SideActionsProps = { video: Video; onOpenComments: () => void };

function SideActionList({ video, onOpenComments }: SideActionsProps) {
  return <>{feedActions(video).map((action) => renderSideAction(action, onOpenComments))}</>;
}

function renderSideAction(action: FeedAction, onOpenComments: () => void) {
  return (
    <SideAction
      key={action.key}
      action={action}
      onPress={feedActionPress(action.key, onOpenComments)}
    />
  );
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

type SideActionProps = { action: FeedAction; onPress?: (() => void) | undefined };

function sideActionProps(action: FeedAction, onPress: (() => void) | undefined) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    className: "min-h-[44px] min-w-[44px] items-center justify-center gap-[3px]",
    onPress,
  };
}
