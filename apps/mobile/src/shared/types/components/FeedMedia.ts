import type { VideoPlayer } from "expo-video";
import type { Video } from "../index";
import type { FeedSound } from "../utils/feedSound";

export type FeedMediaProps = { video: Video; active: boolean; warm: boolean };

export type FeedPictureProps = {
  video: Video;
  player: VideoPlayer;
  uri: string | null;
  paused: boolean;
};

export type FeedSoundProps = { sound: FeedSound | null; playing: boolean };

export type FeedTimelineProps = {
  player: VideoPlayer;
  setSeeking: (value: boolean) => void;
};

export type FeedPlayButtonProps = { playing: boolean; onPress: () => void };

export type SoundLineProps = { video: Video };
