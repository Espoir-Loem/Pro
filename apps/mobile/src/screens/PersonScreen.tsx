import { Text, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { VideoGrid } from "../shared/components/ProfileContentTabs";
import { people } from "../shared/data";
import { useApp } from "../shared/hooks/useApp";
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
      <View className="mt-6">
        <VideoGrid videos={videos} author={name} mascot={null} />
      </View>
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
