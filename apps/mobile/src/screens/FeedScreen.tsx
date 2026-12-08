import { useState } from "react";
import { FlatList, View } from "react-native";
import type { LayoutChangeEvent, ListRenderItemInfo } from "react-native";
import { VideoFeedCard } from "../shared/components/VideoFeedCard";
import { useInfiniteFeed } from "../shared/hooks/useInfiniteFeed";
import type { Video } from "../shared/types";
import type { ScreenProps } from "../shared/types/screenRegistry";
import type { VideoPagesProps, FeedLayoutProps } from "../shared/types/screens/FeedScreen";
import type { SocialState } from "../shared/types/hooks/useSocial";

export function FeedScreen({ social }: ScreenProps) {
  const [pageHeight, setPageHeight] = useState(1);
  const feed = useInfiniteFeed(social.videos);
  const onLayout = (event: LayoutChangeEvent) => setPageHeight(event.nativeEvent.layout.height);
  return <FeedLayout {...{ pageHeight, onLayout, feed, social }} />;
}

function FeedLayout(props: FeedLayoutProps) {
  return (
    <View className="flex-1 bg-[#111318]" onLayout={props.onLayout}>
      <VideoPages {...videoPagesProps(props)} />
    </View>
  );
}

function videoPagesProps(props: FeedLayoutProps): VideoPagesProps {
  return {
    pageHeight: props.pageHeight,
    items: props.feed.items,
    onEndReached: props.feed.loadMore,
    social: props.social,
  };
}

function VideoPages({ pageHeight, items, onEndReached, social }: VideoPagesProps) {
  return (
    <FlatList
      {...flatListProps(pageHeight, items, onEndReached, social)}
      className="flex-1 bg-[#111318]"
    />
  );
}

function flatListProps(
  pageHeight: number,
  items: Video[],
  onEndReached: () => void,
  social: SocialState,
) {
  return {
    ...renderingProps(pageHeight, items, social),
    ...pagingProps,
    snapToInterval: pageHeight,
    onEndReached,
  };
}

function renderingProps(pageHeight: number, items: Video[], social: SocialState) {
  return {
    data: items,
    keyExtractor: videoKey,
    renderItem: renderItem(pageHeight, social),
    getItemLayout: (_data: Readonly<ArrayLike<Video>> | undefined, index: number) =>
      itemLayout(index, pageHeight),
  };
}

const pagingProps = {
  pagingEnabled: true,
  showsVerticalScrollIndicator: false,
  decelerationRate: "fast" as const,
  snapToAlignment: "start" as const,
  onEndReachedThreshold: 0.4,
  initialNumToRender: 4,
  maxToRenderPerBatch: 4,
  windowSize: 7,
};

function renderItem(pageHeight: number, social: SocialState) {
  return (info: ListRenderItemInfo<Video>) => renderVideo(info.item, pageHeight, social);
}

function renderVideo(video: Video, height: number, social: SocialState) {
  return <VideoFeedCard video={video} height={height} social={social} />;
}

function videoKey(video: Video) {
  return video.id;
}

function itemLayout(index: number, length: number) {
  return { length, offset: length * index, index };
}
