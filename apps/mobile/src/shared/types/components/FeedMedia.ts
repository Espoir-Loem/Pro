import type { VideoPlayer } from "expo-video";
import type { Video } from "../index";

export type FeedMediaProps = { video: Video; active: boolean };

export type FeedPictureProps = {
  video: Video;
  player: VideoPlayer;
  uri: string | null;
  paused: boolean;
};

export type FeedPlayButtonProps = { playing: boolean; onPress: () => void };

export type SoundLineProps = { video: Video };
