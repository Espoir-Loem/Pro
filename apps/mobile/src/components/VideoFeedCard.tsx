import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../feedDate";
import { squircle } from "../squircle";
import type { Video } from "../types";
import { Avatar } from "./Avatar";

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
  return (
    <>
      <Media video={video} />
      <Caption video={video} />
      <SideActions video={video} />
    </>
  );
}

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

function Caption({ video }: { video: Video }) {
  return (
    <View className="absolute bottom-6 left-4 right-[68px]">
      <Text className="text-[15px] font-extrabold text-white">{video.author}</Text>
      <CaptionDetails video={video} />
    </View>
  );
}

function CaptionDetails({ video }: { video: Video }) {
  return (
    <>
      <CaptionDetailsTop video={video} />
      <CaptionDetailsBottom video={video} />
    </>
  );
}

function CaptionDetailsTop({ video }: { video: Video }) {
  return (
    <>
      <Text className="mt-[3px] text-[12px] text-white/80">{video.trade}</Text>
      <Text className="mt-2 text-[14px] leading-5 text-white">{video.caption}</Text>
    </>
  );
}

function CaptionDetailsBottom({ video }: { video: Video }) {
  return (
    <>
      <Text className="mt-[6px] text-[12px] text-white/80">{video.city}</Text>
      <Text className="mt-[3px] text-[11px] text-white/70">
        {formatFeedDate(video.publishedAt)}
      </Text>
    </>
  );
}

function CreatorActions({ video }: { video: Video }) {
  return <CreatorProfile video={video} />;
}

function CreatorProfile({ video }: { video: Video }) {
  return (
    <View className="relative h-11 w-11 overflow-visible">
      <CreatorProfileButton video={video} />
      <AddCreatorButton />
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

function AddCreatorButton() {
  const [added, setAdded] = useState(false);
  return (
    <Pressable hitSlop={8} {...addProps(added, setAdded)}>
      <AppIcon {...addIconProps(added)} />
    </Pressable>
  );
}

function addIconProps(added: boolean) {
  return {
    name: added ? ("checkmark" as const) : ("plus" as const),
    size: 14,
    tintColor: "#FFFFFF",
  };
}

const addClass =
  "absolute bottom-0 left-1/2 h-[22px] w-[22px] -translate-x-1/2 translate-y-1/2 items-center justify-center overflow-visible rounded-full border border-white";

function addProps(added: boolean, setAdded: (value: boolean) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: added ? "Retirer" : "Ajouter",
    accessibilityState: { selected: added },
    onPress: () => setAdded(!added),
    className: addClass,
    style: squircle,
  };
}

function SideActions({ video }: { video: Video }) {
  return (
    <View className="absolute bottom-[30px] right-3 items-center gap-[12px]">
      <CreatorActions video={video} />
      {actions(video).map((action) => (
        <SideAction key={action.key} action={action} />
      ))}
    </View>
  );
}

function actions(video: Video): Action[] {
  return [
    { key: "like", icon: "heart", label: "J'aime", value: video.likes },
    { key: "comment", icon: "message", label: "Commenter", value: video.comments },
    { key: "save", icon: "bookmark", label: "Sauvegarder", value: "" },
    { key: "share", icon: "square.and.arrow.up", label: "Partager", value: "" },
  ];
}

function SideAction({ action }: { action: Action }) {
  return (
    <Pressable {...sideActionProps(action)}>
      <SideContent action={action} />
    </Pressable>
  );
}

function sideActionProps(action: Action) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: action.label,
    className: "min-h-[44px] min-w-[44px] items-center justify-center gap-[3px]",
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
