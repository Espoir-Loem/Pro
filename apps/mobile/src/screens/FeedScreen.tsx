import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { BrandHeader } from "../components/BrandHeader";
import { FilterRow } from "../components/FilterRow";
import { VideoCard } from "../components/VideoCard";
import { copy } from "../copy";
import { cities, videos } from "../data";
import { colors, space } from "../theme";

export function FeedScreen() {
  const [city, setCity] = useState(cities[0]);
  return <FeedBody city={city} onCity={setCity} />;
}

function FeedBody({ city, onCity }: { city: string; onCity: (city: string) => void }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <FeedContent city={city} onCity={onCity} />
    </ScrollView>
  );
}

function FeedContent({ city, onCity }: { city: string; onCity: (city: string) => void }) {
  return (
    <>
      <BrandHeader city={city} />
      <Text style={styles.kicker}>{copy.feedKicker}</Text>
      <FilterRow items={cities} active={city} onSelect={onCity} />
      <FeedList />
    </>
  );
}

function FeedList() {
  return (
    <>
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: {
    paddingHorizontal: space.lg,
    paddingBottom: space.xxl,
  },
  kicker: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginTop: space.md,
  },
});
