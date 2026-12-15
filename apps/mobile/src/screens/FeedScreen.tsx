import { useRef, useState } from "react";
import { useIsFocused } from "expo-router";
import { FlatList, Text, View } from "react-native";
import type { LayoutChangeEvent, ListRenderItemInfo } from "react-native";
import { VideoFeedCard } from "../shared/components/VideoFeedCard";
import { useApp } from "../shared/hooks/useApp";
import { useInfiniteFeed } from "../shared/hooks/useInfiniteFeed";
import { organizationNames, scopeVideos } from "../shared/utils/feedScope";
import { visibleKey } from "../shared/utils/feedSound";
import type { ViewableToken } from "../shared/types/utils/feedSound";
import type { FeedScope, Video } from "../shared/types";
import type { VideoPagesProps, FeedLayoutProps } from "../shared/types/screens/FeedScreen";
import type { SocialState } from "../shared/types/hooks/useSocial";

export function FeedScreen() {
  const { social, accounts, scope } = useApp();
  const organizations = organizationNames(accounts.accounts);
  const source = scopeVideos(social.videos, scope, social.following, organizations);
  return <ScopedFeed key={scope} source={source} social={social} scope={scope} />;
}

function ScopedFeed({
  source,
  social,
  scope,
}: {
  source: Video[];
  social: SocialState;
  scope: FeedScope;
}) {
  const [pageHeight, setPageHeight] = useState(1);
  const feed = useInfiniteFeed(source);
  const onLayout = (event: LayoutChangeEvent) => setPageHeight(event.nativeEvent.layout.height);
  if (source.length === 0) return <FeedEmpty scope={scope} />;
  return <FeedLayout {...{ pageHeight, onLayout, feed, social }} />;
}

function FeedEmpty({ scope }: { scope: FeedScope }) {
  return (
    <View className="flex-1 items-center justify-center bg-[#111318] px-8">
      <Text className="text-center text-lg text-white/80">{emptyMessage(scope)}</Text>
    </View>
  );
}

function emptyMessage(scope: FeedScope) {
  if (scope === "following") return "Suivez un créateur depuis le fil pour voir ses vidéos ici.";
  return "Aucune vidéo d'entreprise pour le moment. Publiez depuis une page d'organisation.";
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
  const [activeKey, setActiveKey] = useState<string | null>(items[0]?.id ?? null);
  const onViewable = useRef(({ viewableItems }: { viewableItems: ViewableToken[] }) =>
    setActiveKey(visibleKey(viewableItems)),
  ).current;
  const focused = useIsFocused();
  return (
    <FlatList
      {...flatListProps(pageHeight, items, onEndReached, social, focused ? activeKey : null)}
      onViewableItemsChanged={onViewable}
      viewabilityConfig={viewability}
      extraData={focused ? activeKey : null}
      className="flex-1 bg-[#111318]"
    />
  );
}

const viewability = { itemVisiblePercentThreshold: 60 };

function flatListProps(
  pageHeight: number,
  items: Video[],
  onEndReached: () => void,
  social: SocialState,
  activeKey: string | null,
) {
  return {
    ...renderingProps(pageHeight, items, social, activeKey),
    ...pagingProps,
    snapToInterval: pageHeight,
    onEndReached,
  };
}

function renderingProps(
  pageHeight: number,
  items: Video[],
  social: SocialState,
  activeKey: string | null,
) {
  return {
    data: items,
    keyExtractor: videoKey,
    renderItem: renderItem(pageHeight, social, activeKey),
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

function renderItem(pageHeight: number, social: SocialState, activeKey: string | null) {
  return (info: ListRenderItemInfo<Video>) =>
    renderVideo(info.item, pageHeight, social, info.item.id === activeKey);
}

function renderVideo(video: Video, height: number, social: SocialState, active: boolean) {
  return <VideoFeedCard video={video} height={height} social={social} active={active} />;
}

function videoKey(video: Video) {
  return video.id;
}

function itemLayout(index: number, length: number) {
  return { length, offset: length * index, index };
}
