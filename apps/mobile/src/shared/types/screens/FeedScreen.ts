import type { Video } from "../index";
import type { LayoutChangeEvent } from "react-native";
import type { InfiniteFeed } from "../hooks/useInfiniteFeed";

export type VideoPagesProps = {
  pageHeight: number;
  items: Video[];
  onEndReached: () => void;
};

export type FeedLayoutProps = {
  pageHeight: number;
  onLayout: (event: LayoutChangeEvent) => void;
  feed: InfiniteFeed;
};
