import { useRef, useState } from "react";
import { useIsFocused } from "expo-router";
import { FlatList, View } from "react-native";
import type { LayoutChangeEvent, ListRenderItemInfo } from "react-native";
import { PostFeedCard } from "../shared/components/PostFeedCard";
import { EmptyState } from "../shared/components/EmptyState";
import { VideoFeedCard } from "../shared/components/VideoFeedCard";
import { useApp } from "../shared/hooks/useApp";
import { useInfiniteFeed } from "../shared/hooks/useInfiniteFeed";
import { authorOfPost, feedEntries, roleOfPost } from "../shared/utils/feedEntries";
import { organizationNames, scopeVideos } from "../shared/utils/feedScope";
import { visibleKey } from "../shared/utils/feedSound";
import type { ViewableToken } from "../shared/types/utils/feedSound";
import type { FeedEntry, FeedPagesProps, ScopedFeedProps } from "../shared/types/utils/feedEntries";
import type { Account, FeedScope, TextPost } from "../shared/types";
import type { SocialState } from "../shared/types/hooks/useSocial";

export function FeedScreen() {
  const { social, accounts, scope } = useApp();
  const organizations = organizationNames(accounts.accounts);
  const source = scopeVideos(social.videos, scope, social.following, organizations);
  return (
    <ScopedFeed
      key={scope}
      source={source}
      posts={accounts.activePosts}
      accounts={accounts.accounts}
      social={social}
      scope={scope}
    />
  );
}

function ScopedFeed({ source, posts, accounts, social, scope }: ScopedFeedProps) {
  const [pageHeight, setPageHeight] = useState(1);
  const feed = useInfiniteFeed(source);
  const onLayout = (event: LayoutChangeEvent) => setPageHeight(event.nativeEvent.layout.height);
  if (source.length === 0 && posts.length === 0) return <FeedEmpty scope={scope} />;
  return (
    <View className="flex-1 bg-[#111318]" onLayout={onLayout}>
      <FeedPages
        pageHeight={pageHeight}
        entries={feedEntries(feed.items, posts)}
        accounts={accounts}
        onEndReached={feed.loadMore}
        social={social}
      />
    </View>
  );
}

function FeedEmpty({ scope }: { scope: FeedScope }) {
  return (
    <View className="flex-1 items-center justify-center bg-[#111318]">
      <EmptyState tone="dark" title={emptyMessage(scope)} />
    </View>
  );
}

function emptyMessage(scope: FeedScope) {
  if (scope === "following") return "Suivez un créateur depuis le fil pour voir ses vidéos ici.";
  return "Aucune vidéo d'entreprise pour le moment. Publiez depuis une page d'organisation.";
}

function FeedPages({ pageHeight, entries, accounts, onEndReached, social }: FeedPagesProps) {
  const [activeKey, setActiveKey] = useState<string | null>(
    entries[0] ? entryKey(entries[0]) : null,
  );
  const onViewable = useRef(({ viewableItems }: { viewableItems: ViewableToken[] }) =>
    setActiveKey(visibleKey(viewableItems)),
  ).current;
  const focused = useIsFocused();
  const active = focused ? activeKey : null;
  return (
    <FlatList
      {...listProps(pageHeight, entries, accounts, onEndReached, social, active)}
      onViewableItemsChanged={onViewable}
      viewabilityConfig={viewability}
      extraData={active}
      className="flex-1 bg-[#111318]"
    />
  );
}

const viewability = { itemVisiblePercentThreshold: 60 };

function listProps(
  pageHeight: number,
  entries: FeedEntry[],
  accounts: Account[],
  onEndReached: () => void,
  social: SocialState,
  active: string | null,
) {
  return {
    data: entries,
    keyExtractor: entryKey,
    renderItem: renderEntry(pageHeight, accounts, social, active),
    getItemLayout: (_data: Readonly<ArrayLike<FeedEntry>> | undefined, index: number) =>
      itemLayout(index, pageHeight),
    ...pagingProps,
    snapToInterval: pageHeight,
    onEndReached,
  };
}

function entryKey(entry: FeedEntry) {
  return entry.kind === "video" ? entry.video.id : `post-${entry.post.id}`;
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

function renderEntry(
  pageHeight: number,
  accounts: Account[],
  social: SocialState,
  active: string | null,
) {
  return (info: ListRenderItemInfo<FeedEntry>) =>
    renderPage(info.item, pageHeight, accounts, social, active);
}

function renderPage(
  entry: FeedEntry,
  height: number,
  accounts: Account[],
  social: SocialState,
  active: string | null,
) {
  if (entry.kind === "post") return renderPost(entry.post, height, accounts, social, active);
  return (
    <VideoFeedCard
      video={entry.video}
      height={height}
      social={social}
      active={entry.video.id === active}
    />
  );
}

function renderPost(
  post: TextPost,
  height: number,
  accounts: Account[],
  social: SocialState,
  active: string | null,
) {
  const author = authorOfPost(post, accounts);
  const following = social.following.includes(author);
  const onFollow = () => social.toggleFollow(author);
  return (
    <PostFeedCard
      post={post}
      author={author}
      role={roleOfPost(post, accounts)}
      following={following}
      onFollow={onFollow}
      height={height}
      social={social}
      active={post.id === active}
    />
  );
}

function itemLayout(index: number, length: number) {
  return { length, offset: length * index, index };
}
