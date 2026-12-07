import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import type { LayoutChangeEvent, ListRenderItemInfo } from "react-native";
import { TikTokVideoCard } from "../components/TikTokVideoCard";
import { videos } from "../data";
import type { Video } from "../types";

export function FeedScreen() {
  const [pageHeight, setPageHeight] = useState(1);
  const onLayout = (event: LayoutChangeEvent) => setPageHeight(event.nativeEvent.layout.height);
  return (
    <View style={styles.screen} onLayout={onLayout}>
      <VideoPages pageHeight={pageHeight} />
    </View>
  );
}

function VideoPages({ pageHeight }: { pageHeight: number }) {
  return <FlatList {...flatListProps(pageHeight)} style={styles.screen} />;
}

function flatListProps(pageHeight: number) {
  return { ...renderingProps(pageHeight), ...pagingProps, snapToInterval: pageHeight };
}

function renderingProps(pageHeight: number) {
  return {
    data: videos,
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
};

function renderItem(pageHeight: number) {
  return (info: ListRenderItemInfo<Video>) => renderVideo(info.item, pageHeight);
}

function renderVideo(video: Video, height: number) {
  return <TikTokVideoCard video={video} height={height} />;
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
