import type { Video } from "../index";
import type { LayoutChangeEvent } from "react-native";
import type { InfiniteFeed } from "../hooks/useInfiniteFeed";
import type { SocialState } from "../hooks/useSocial";

export type VideoPagesProps = {
  pageHeight: number;
  items: Video[];
  onEndReached: () => void;
  social: SocialState;
};

export type FeedLayoutProps = {
  pageHeight: number;
  onLayout: (event: LayoutChangeEvent) => void;
  feed: InfiniteFeed;
  social: SocialState;
};
