import { Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";
import type { TextPost } from "../types";
import type { Props } from "../types/components/TextPostList";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function TextPostList({ posts }: Props) {
  return (
    <View className="mx-4 mt-4 gap-2">
      <Text className="text-base font-extrabold text-ink">Publications</Text>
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
    <SquircleView radius={14} fill={colors.surface} stroke={colors.line} className="p-3">
      <Text className="text-base text-muted">Aucune publication sur ce compte pour le moment.</Text>
    </SquircleView>
  );
}

function PostCard({ post }: { post: TextPost }) {
  return (
    <SquircleView radius={14} fill={colors.surface} stroke={colors.line} className="gap-2 p-3">
      <RichText value={post.body} className="text-base text-ink" />
      <PostAttachment post={post} />
      <Text className="text-sm text-muted">
        {formatFeedDate(post.publishedAt)} · {post.likes} J'aime · {post.comments} commentaires
      </Text>
    </SquircleView>
  );
}
