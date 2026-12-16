import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { PostFeedCardProps } from "../types/components/PostFeedCard";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";

/** Full-screen feed page of a text, photo or document post, in the video feed design. */
export function PostFeedCard({ post, height }: PostFeedCardProps) {
  return (
    <View className="justify-center gap-3 bg-[#111318] px-6" style={{ height }}>
      <RichText value={post.body} className="text-xl leading-7 font-bold text-white" />
      <PostAttachment post={post} />
      <Text className="text-sm text-white/70">
        {formatFeedDate(post.publishedAt)} · {post.likes} J'aime · {post.comments} commentaires
      </Text>
    </View>
  );
}
