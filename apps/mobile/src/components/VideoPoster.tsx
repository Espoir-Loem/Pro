import { Text, View } from "react-native";
import type { Video } from "../types";

export function VideoPoster({ video }: { video: Video }) {
  return (
    <View className="h-[216px] justify-end" style={{ backgroundColor: video.poster }}>
      <PosterBackground video={video} />
      <Play />
      <PosterCorners video={video} />
    </View>
  );
}

function PosterBackground({ video }: { video: Video }) {
  return (
    <View
      className="absolute bottom-0 left-0 right-0 h-[108px] opacity-60"
      style={{ backgroundColor: video.posterDeep }}
    />
  );
}

function PosterCorners({ video }: { video: Video }) {
  return (
    <>
      <PosterTag video={video} />
      <PosterDuration video={video} />
    </>
  );
}

function PosterTag({ video }: { video: Video }) {
  return (
    <Text className="absolute top-3 left-3 text-[11px] font-bold tracking-[0.8px] text-play uppercase">
      {video.trade}
    </Text>
  );
}

function PosterDuration({ video }: { video: Video }) {
  return (
    <Text className="absolute bottom-3 right-3 text-[12px] font-semibold text-play">
      {video.duration}
    </Text>
  );
}

function Play() {
  return (
    <View className="absolute top-0 right-0 bottom-0 left-0 items-center justify-center">
      <View className="h-[58px] w-[58px] items-center justify-center rounded-full border border-[rgba(246,244,238,0.45)] bg-[rgba(246,244,238,0.16)]">
        <View className="ml-1 h-0 w-0 border-y-[11px] border-l-[18px] border-y-transparent border-l-play" />
      </View>
    </View>
  );
}
