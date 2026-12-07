import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { formatDateAndCity } from "../feedDate";
import { squircle } from "../squircle";
import type { Video } from "../types";
import { Avatar } from "./Avatar";
import { CommentsSheet } from "./CommentsSheet";
import { FeedDescription } from "./FeedDescription";

type Props = { video: Video; height: number };
type SymbolName = SymbolViewProps["name"];
type Action = { key: string; icon: SymbolName; label: string; value: string };

export function VideoFeedCard(props: Props) {
  return <VideoFeedPage {...props} />;
}

function VideoFeedPage({ video, height }: Props) {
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
  const openComments = () => setCommentsOpen(true);
  const closeComments = () => setCommentsOpen(false);
  return <VideoFeedBody {...{ video, commentsOpen, openComments, closeComments }} />;
}

function VideoFeedBody({ video, commentsOpen, openComments, closeComments }: VideoFeedBodyProps) {
  return (
    <>
      <Media video={video} />
      <Caption video={video} onOpenComments={openComments} />
      <SideActions video={video} onOpenComments={openComments} />
      <CommentsSheet video={video} visible={commentsOpen} onClose={closeComments} />
    </>
  );
}

type VideoFeedBodyProps = {
  video: Video;
  commentsOpen: boolean;
  openComments: () => void;
  closeComments: () => void;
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

function CreatorActions({ video }: { video: Video }) {
  return <CreatorProfile video={video} />;
}

function CreatorProfile({ video }: { video: Video }) {
  return (
    <View className="relative h-11 w-11 overflow-visible">
      <CreatorProfileButton video={video} />
    </View>
  );
}

function CreatorProfileButton({ video }: { video: Video }) {
  return (
    <Pressable {...creatorProfileProps}>
      <Avatar initials={video.initials} size={44} tone="warm" />
    </Pressable>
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
      <CreatorActions video={video} />
      {actions(video).map((action) => renderSideAction(action, onOpenComments))}
    </View>
  );
}

type SideActionsProps = { video: Video; onOpenComments: () => void };

function renderSideAction(action: Action, onOpenComments: () => void) {
  return (
    <SideAction
      key={action.key}
      action={action}
      onPress={sideActionPress(action.key, onOpenComments)}
    />
  );
}

function sideActionPress(key: string, onOpenComments: () => void): (() => void) | undefined {
  return key === "comment" ? onOpenComments : undefined;
}

function actions(video: Video): Action[] {
  return [
    { key: "like", icon: "heart", label: "J'aime", value: video.likes },
    { key: "comment", icon: "message", label: "Commenter", value: video.comments },
    { key: "save", icon: "bookmark", label: "Sauvegarder", value: "" },
    { key: "share", icon: "square.and.arrow.up", label: "Partager", value: "" },
  ];
}

function SideAction({ action, onPress }: SideActionProps) {
  return (
    <Pressable {...sideActionProps(action, onPress)}>
      <SideContent action={action} />
    </Pressable>
  );
}

type SideActionProps = { action: Action; onPress?: (() => void) | undefined };

function sideActionProps(action: Action, onPress: (() => void) | undefined) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    className: "min-h-[44px] min-w-[44px] items-center justify-center gap-[3px]",
    onPress,
  };
}

function SideContent({ action }: { action: Action }) {
  return (
    <>
      <AppIcon name={action.icon} size={30} tintColor="#FFFFFF" />
      {action.value ? (
        <Text className="text-[11px] font-bold text-white">{action.value}</Text>
      ) : null}
    </>
  );
}
