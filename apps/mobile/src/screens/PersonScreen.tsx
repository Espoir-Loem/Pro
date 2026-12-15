import { Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { people } from "../shared/data";
import { useApp } from "../shared/hooks/useApp";
import { formatFeedDate } from "../shared/utils/feedDate";
import { personPlace, personVideos } from "../shared/utils/personProfile";
import type { Person } from "../shared/types";
import type { PersonProfileProps } from "../shared/types/screens/PersonScreen";
import { SquircleView } from "../shared/components/SquircleView";
import { colors } from "../shared/utils/theme";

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
      <Text className="text-2xl font-extrabold text-ink">{name}</Text>
      <Text className="text-base text-muted">{personPlace(person, videos)}</Text>
      <PersonNote person={person} />
    </View>
  );
}

function PersonNote({ person }: { person: Person | null }) {
  if (person === null) return null;
  return <Text className="mt-1 text-center text-base text-muted">{person.note}</Text>;
}

function VideoList({ videos }: { videos: ReturnType<typeof personVideos> }) {
  if (videos.length === 0) return <EmptyVideos />;
  return (
    <View className="mt-4 gap-2">
      <Text className="text-base font-extrabold text-ink">Vidéos</Text>
      {videos.map((video) => (
        <VideoRow key={video.id} video={video} />
      ))}
    </View>
  );
}

function VideoRow({ video }: { video: ReturnType<typeof personVideos>[number] }) {
  return (
    <SquircleView
      radius={14}
      fill={colors.surface}
      stroke={colors.line}
      className="flex-row gap-3 p-3"
    >
      <SquircleView radius={10} fill={video.poster} className="h-12 w-12" />
      <View className="flex-1">
        <Text className="text-base text-ink">{video.caption}</Text>
        <Text className="mt-1 text-sm text-muted">{formatFeedDate(video.publishedAt)}</Text>
      </View>
    </SquircleView>
  );
}

function EmptyVideos() {
  return (
    <Text className="mt-4 text-base text-muted">Aucune vidéo publiée par cette personne.</Text>
  );
}
