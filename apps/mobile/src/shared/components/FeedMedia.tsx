import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { videoSources } from "../data/videoSources";
import { useFeedPlayback } from "../hooks/useFeedPlayback";
import { useFeedSound } from "../hooks/useFeedSound";
import { useToggle } from "../hooks/useToggle";
import { useTrimLoop } from "../hooks/useVideoPlayback";
import { filteredSource } from "../utils/filters";
import { soundLine, soundOf } from "../utils/feedSound";
import type {
  FeedMediaProps,
  FeedPictureProps,
  FeedPlayButtonProps,
  SoundLineProps,
} from "../types/components/FeedMedia";
import { AppIcon } from "./AppIcon";
import { FilteredVideo } from "./FilteredVideo";
import { VideoTimeline } from "./VideoTimeline";

/** Video of a feed page with its sound, playing only while the page is on screen. */
export function FeedMedia({ video, active }: FeedMediaProps) {
  const source = videoSources[video.id];
  const uri = filteredSource(source, video.filter);
  const sound = soundOf(video.id);
  const player = useVideoPlayer(uri === null ? (source ?? null) : null);
  const paused = useToggle(false);
  const [seeking, setSeeking] = useState(false);
  const playing = active && !paused.value;
  useFeedPlayback(player, playing, sound !== null);
  useFeedSound(sound, playing && !seeking);
  useTrimLoop(uri === null ? player : null, video.trim);
  return (
    <>
      <FeedPicture video={video} player={player} uri={uri} paused={!playing} />
      <View className="absolute top-0 right-0 bottom-0 left-0 bg-[rgba(0,0,0,0.12)]" />
      <FeedPlayButton playing={playing} onPress={paused.toggle} />
      <VideoTimeline
        player={player}
        style={{ zIndex: 10 }}
        onSeekStart={() => setSeeking(true)}
        onSeekEnd={() => setSeeking(false)}
      />
    </>
  );
}

function FeedPicture({ video, player, uri, paused }: FeedPictureProps) {
  if (uri !== null)
    return (
      <FilteredVideo uri={uri} filter={video.filter ?? "none"} trim={video.trim} paused={paused} />
    );
  if (videoSources[video.id] === undefined) {
    return (
      <View
        className="absolute top-0 right-0 bottom-0 left-0"
        style={{ backgroundColor: video.poster }}
      />
    );
  }
  return <VideoView player={player} style={fill} contentFit="cover" nativeControls={false} />;
}

const fill = { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 };

function FeedPlayButton({ playing, onPress }: FeedPlayButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={playing ? "Mettre en pause" : "Lire"}
      onPress={onPress}
      className="absolute top-0 right-0 bottom-0 left-0 items-center justify-center"
    >
      {playing ? null : (
        <View className="items-center justify-center rounded-full bg-black/40 p-4">
          <AppIcon name="play.fill" size={56} tintColor="#FFFFFF" />
        </View>
      )}
    </Pressable>
  );
}

/** Sound of the video under its caption, as the TikTok ticker. */
export function SoundLine({ video }: SoundLineProps) {
  return (
    <View className="flex-row items-center gap-1.5">
      <AppIcon name="music.note" size={14} tintColor="#FFFFFF" />
      <Text className="flex-1 text-sm font-semibold text-white" numberOfLines={1}>
        {soundLine(soundOf(video.id), video.author)}
      </Text>
    </View>
  );
}
