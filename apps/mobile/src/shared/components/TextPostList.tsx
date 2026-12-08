import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import { RichText } from "./RichText";
import type { TextPost } from "../types";
import type { Props } from "../types/components/TextPostList";

export function TextPostList({ posts }: Props) {
  return (
    <View className="mx-4 mt-4 gap-2">
      <Text className="text-[14px] font-extrabold text-ink">Publications</Text>
      <PostItems posts={posts} />
    </View>
  );
}

function PostItems({ posts }: Props) {
  if (posts.length === 0) return <EmptyPosts />;
  return (
    <>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}

function EmptyPosts() {
  return (
    <View className="rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[13px] text-muted">
        Aucune publication sur ce compte pour le moment.
      </Text>
    </View>
  );
}

function PostCard({ post }: { post: TextPost }) {
  return (
    <View className="gap-2 rounded-[14px] border border-line bg-surface p-3">
      <RichText value={post.body} className="text-[14px] leading-[20px] text-ink" />
      <Text className="text-[11px] text-muted">
        {formatFeedDate(post.publishedAt)} · {post.likes} J'aime · {post.comments} commentaires
      </Text>
    </View>
  );
}
