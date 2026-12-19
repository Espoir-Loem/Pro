import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { usePressFeedback } from "../hooks/usePressFeedback";
import type { Account, AnimalKind, JobOffer, TextPost, Video } from "../types";
import type {
  ProfileContentTabsProps,
  ProfileTab,
  ProfileTabButtonProps,
  ProfileTabKey,
  ProfileVideoGridProps,
} from "../types/components/Profile";
import { colors } from "../utils/theme";
import { placeholderImages } from "../data/placeholderImages";
import { Avatar } from "./Avatar";
import { CachedImage } from "./CachedImage";

const tabs: ProfileTab[] = [
  { key: "portfolio", label: "Portfolio" },
  { key: "videos", label: "Vidéos" },
  { key: "posts", label: "Posts" },
  { key: "jobs", label: "Offres" },
];

const tileShade = ["rgba(0,0,0,0.18)", "rgba(0,0,0,0)", "rgba(0,0,0,0.78)"] as const;

function coverSource(cover: string) {
  const key = cover as keyof typeof placeholderImages;
  return placeholderImages[key] ?? placeholderImages["dark-desk"];
}

/** TikTok-style tabs filtering the profile content by category. */
export function ProfileContentTabs({
  account,
  videos,
  posts,
  jobs,
  works,
}: ProfileContentTabsProps) {
  const [active, setActive] = useState<ProfileTabKey>("portfolio");
  return (
    <View className="mt-6">
      <TabRow active={active} onChange={setActive} />
      <View className="mx-4 mt-4">
        {active === "portfolio" ? <PortfolioSection works={works} /> : null}
        {active === "videos" ? (
          <VideoGrid videos={videos} author={account.name} mascot={account.mascot} />
        ) : null}
        {active === "posts" ? <PostGrid posts={posts} account={account} /> : null}
        {active === "jobs" ? <JobGrid jobs={jobs} account={account} /> : null}
      </View>
    </View>
  );
}

function TabRow({
  active,
  onChange,
}: {
  active: ProfileTabKey;
  onChange: (key: ProfileTabKey) => void;
}) {
  return (
    <View className="border-b border-line" accessibilityRole="tablist">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex-1 gap-6 px-4"
      >
        {tabs.map((tab) => (
          <TabButton
            key={tab.key}
            tab={tab}
            active={tab.key === active}
            onPress={() => onChange(tab.key)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function TabButton({ tab, active, onPress }: ProfileTabButtonProps) {
  const press = usePressFeedback();
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={tab.label}
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      hitSlop={10}
    >
      <Animated.View style={press.style} className="items-center gap-2 pb-2">
        <TabLabel tab={tab} active={active} />
        <TabUnderline active={active} />
      </Animated.View>
    </Pressable>
  );
}

function TabLabel({ tab, active }: { tab: ProfileTab; active: boolean }) {
  return (
    <Text className={`text-base font-bold ${active ? "text-ink" : "text-muted"}`}>{tab.label}</Text>
  );
}

function TabUnderline({ active }: { active: boolean }) {
  return (
    <View
      className="h-[2px] w-full rounded-full"
      style={{ backgroundColor: active ? colors.accent : "transparent" }}
    />
  );
}

function PortfolioSection({ works }: { works: ProfileContentTabsProps["works"] }) {
  if (works.length === 0) return <EmptySection label="Aucune réalisation pour le moment." />;
  return (
    <View className="flex-row flex-wrap justify-between gap-y-3">
      {works.map((work) => (
        <WorkTile key={work.id} work={work} />
      ))}
    </View>
  );
}

function WorkTile({ work }: { work: ProfileContentTabsProps["works"][number] }) {
  return (
    <View
      accessible
      accessibilityLabel={`${work.title}, ${work.detail}`}
      className="aspect-[4/5] w-[48.5%] justify-end overflow-hidden rounded-[18px] p-3"
    >
      <CachedImage
        source={coverSource(work.cover)}
        style={StyleSheet.absoluteFill}
        accessibilityIgnoresInvertColors
      />
      <LinearGradient colors={tileShade} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <Text className="text-base leading-5 font-extrabold text-play">{work.title}</Text>
      <Text className="text-sm text-play/80">{work.detail}</Text>
    </View>
  );
}

/** Grid of videos of one account, reused by the profile and the public person page. */
export function VideoGrid({ videos, author, mascot }: ProfileVideoGridProps) {
  if (videos.length === 0) return <EmptySection label="Aucune vidéo publiée." />;
  return (
    <View className="flex-row flex-wrap justify-between gap-y-3">
      {videos.map((video) => (
        <VideoTile key={video.id} video={video} author={author} mascot={mascot} />
      ))}
    </View>
  );
}

function VideoTile({
  video,
  author,
  mascot,
}: {
  video: Video;
  author: string;
  mascot: AnimalKind | null;
}) {
  return (
    <View
      accessible
      accessibilityLabel={`${video.caption}, ${video.city}`}
      className="aspect-[4/5] w-[48.5%] justify-end overflow-hidden rounded-[18px] p-3"
    >
      <TilePoster color={video.poster} />
      <LinearGradient colors={tileShade} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View className="absolute top-3 left-3 flex-row items-center gap-1">
        <Avatar seed={author} animal={mascot} size={26} />
        <Text className="text-xs font-bold text-play">{video.trade}</Text>
      </View>
      <Text className="text-base leading-5 font-extrabold text-play" numberOfLines={2}>
        {video.caption}
      </Text>
      <Text className="text-sm text-play/80">{video.city}</Text>
    </View>
  );
}

function TilePoster({ color }: { color: string }) {
  return (
    <View className="absolute top-0 right-0 bottom-0 left-0" style={{ backgroundColor: color }} />
  );
}

function PostGrid({ posts, account }: { posts: TextPost[]; account: Account }) {
  if (posts.length === 0) return <EmptySection label="Aucun post publié." />;
  return (
    <View className="gap-4">
      {posts.map((post) => (
        <PostTile key={post.id} post={post} account={account} />
      ))}
    </View>
  );
}

function PostTile({ post, account }: { post: TextPost; account: Account }) {
  return (
    <View className="flex-row gap-3 rounded-xl border border-line bg-canvas p-4">
      <Avatar seed={account.name} animal={account.mascot} size={44} />
      <View className="flex-1 gap-1">
        <Text className="text-base font-extrabold text-ink">{account.name}</Text>
        <Text className="text-base text-ink">{post.body}</Text>
        <Text className="text-xs text-muted">{post.publishedAt}</Text>
      </View>
    </View>
  );
}

function JobGrid({ jobs, account }: { jobs: JobOffer[]; account: Account }) {
  if (jobs.length === 0) return <EmptySection label="Aucune offre publiée." />;
  return (
    <View className="gap-4">
      {jobs.map((job) => (
        <JobTile key={job.id} job={job} account={account} />
      ))}
    </View>
  );
}

function JobTile({ job, account }: { job: JobOffer; account: Account }) {
  return (
    <View className="flex-row gap-3 rounded-xl border border-line bg-canvas p-4">
      <Avatar seed={account.name} animal={account.mascot} size={44} />
      <View className="flex-1 gap-1">
        <Text className="text-base font-extrabold text-ink">{job.title}</Text>
        <Text className="text-base text-ink">
          {job.trade} · {job.city}
        </Text>
        <Text className="text-xs text-muted">
          {job.contract} · {job.schedule}
        </Text>
      </View>
    </View>
  );
}

function EmptySection({ label }: { label: string }) {
  return (
    <View className="items-center justify-center py-12">
      <Text className="text-base text-muted">{label}</Text>
    </View>
  );
}
