import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import type { LayoutChangeEvent, ListRenderItemInfo } from "react-native";
import { VideoFeedCard } from "../components/VideoFeedCard";
import { videos } from "../data";
import { useInfiniteFeed } from "../hooks/useInfiniteFeed";
import type { Video } from "../types";

type VideoPagesProps = {
  pageHeight: number;
  items: Video[];
  onEndReached: () => void;
};

export function FeedScreen() {
  const [pageHeight, setPageHeight] = useState(1);
  const feed = useInfiniteFeed(videos);
  const onLayout = (event: LayoutChangeEvent) => setPageHeight(event.nativeEvent.layout.height);
  return <FeedLayout {...{ pageHeight, onLayout, feed }} />;
}

function FeedLayout(props: FeedLayoutProps) {
  return (
    <View style={styles.screen} onLayout={props.onLayout}>
      <VideoPages {...videoPagesProps(props)} />
    </View>
  );
}

function videoPagesProps(props: FeedLayoutProps): VideoPagesProps {
  return {
    pageHeight: props.pageHeight,
    items: props.feed.items,
    onEndReached: props.feed.loadMore,
  };
}

type FeedLayoutProps = {
  pageHeight: number;
  onLayout: (event: LayoutChangeEvent) => void;
  feed: Feed;
};

type Feed = ReturnType<typeof useInfiniteFeed>;

function VideoPages({ pageHeight, items, onEndReached }: VideoPagesProps) {
  return <FlatList {...flatListProps(pageHeight, items, onEndReached)} style={styles.screen} />;
}

function flatListProps(pageHeight: number, items: Video[], onEndReached: () => void) {
  return {
    ...renderingProps(pageHeight, items),
    ...pagingProps,
    snapToInterval: pageHeight,
    onEndReached,
  };
}

function renderingProps(pageHeight: number, items: Video[]) {
  return {
    data: items,
    keyExtractor: videoKey,
    renderItem: renderItem(pageHeight),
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

function renderItem(pageHeight: number) {
  return (info: ListRenderItemInfo<Video>) => renderVideo(info.item, pageHeight);
}

function renderVideo(video: Video, height: number) {
  return <VideoFeedCard video={video} height={height} />;
}

function videoKey(video: Video) {
  return video.id;
}

function itemLayout(index: number, length: number) {
  return { length, offset: length * index, index };
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#111318" },
});
