import { Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { people } from "../shared/data";
import { useApp } from "../shared/hooks/useApp";
import { formatFeedDate } from "../shared/utils/feedDate";
import { personPlace, personVideos } from "../shared/utils/personProfile";
import type { Person } from "../shared/types";
import type { PersonProfileProps } from "../shared/types/screens/PersonScreen";

export function PersonScreen({ name }: PersonProfileProps) {
  const { social } = useApp();
  const person = people.find((item) => item.name === name) ?? null;
  const videos = personVideos(social.videos, name);
  return (
    <ScreenScroll>
      <Identity name={name} person={person} videos={videos} />
      <VideoList videos={videos} />
    </ScreenScroll>
  );
}

function Identity({
  name,
  person,
  videos,
}: {
  name: string;
  person: Person | null;
  videos: ReturnType<typeof personVideos>;
}) {
  return (
    <View className="mt-3 items-center gap-1">
      <Avatar seed={name} size={72} />
      <Text className="text-[20px] font-extrabold text-ink">{name}</Text>
      <Text className="text-[13px] text-muted">{personPlace(person, videos)}</Text>
      <PersonNote person={person} />
    </View>
  );
}

function PersonNote({ person }: { person: Person | null }) {
  if (person === null) return null;
  return (
    <Text className="mt-1 text-center text-[13px] leading-[19px] text-muted">{person.note}</Text>
  );
}

function VideoList({ videos }: { videos: ReturnType<typeof personVideos> }) {
  if (videos.length === 0) return <EmptyVideos />;
  return (
    <View className="mt-4 gap-2">
      <Text className="text-[14px] font-extrabold text-ink">Vidéos</Text>
      {videos.map((video) => (
        <VideoRow key={video.id} video={video} />
      ))}
    </View>
  );
}

function VideoRow({ video }: { video: ReturnType<typeof personVideos>[number] }) {
  return (
    <View className="flex-row gap-3 rounded-[14px] border border-line bg-surface p-3">
      <View className="h-12 w-12 rounded-[10px]" style={{ backgroundColor: video.poster }} />
      <View className="flex-1">
        <Text className="text-[13px] leading-[18px] text-ink">{video.caption}</Text>
        <Text className="mt-1 text-[11px] text-muted">{formatFeedDate(video.publishedAt)}</Text>
      </View>
    </View>
  );
}

function EmptyVideos() {
  return (
    <Text className="mt-4 text-[13px] text-muted">Aucune vidéo publiée par cette personne.</Text>
  );
}
