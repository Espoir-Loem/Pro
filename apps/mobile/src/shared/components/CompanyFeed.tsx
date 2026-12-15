import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { PostAttachment } from "./PostAttachment";
import { RichText } from "./RichText";
import { formatFeedDate } from "../utils/feedDate";
import { postKindLabel } from "../utils/postAttachment";
import type { CompanyItem, JobOffer, TextPost, Video } from "../types";
import type { Props } from "../types/components/CompanyFeed";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

export function CompanyFeed({ items }: Props) {
  if (items.length === 0) return <EmptyFeed />;
  return (
    <View className="mt-4 gap-2">
      <Text className="text-base font-extrabold text-ink">Publications</Text>
      {items.map((item, index) => (
        <CompanyRow key={index} item={item} />
      ))}
    </View>
  );
}

function CompanyRow({ item }: { item: CompanyItem }) {
  if (item.kind === "video") return <VideoRow video={item.video} />;
  if (item.kind === "post") return <PostRow post={item.post} />;
  return <OfferRow offer={item.offer} />;
}

function Card({ label, children }: { label: string; children: ReactNode }) {
  return (
    <SquircleView radius={14} fill={colors.surface} stroke={colors.line} className="gap-1 p-3">
      <Text className="text-sm font-extrabold tracking-[0.6px] text-accent-ink uppercase">
        {label}
      </Text>
      {children}
    </SquircleView>
  );
}

function VideoRow({ video }: { video: Video }) {
  return (
    <Card label="Vidéo">
      <Text className="text-base text-ink">{video.caption}</Text>
      <Text className="text-sm text-muted">{formatFeedDate(video.publishedAt)}</Text>
    </Card>
  );
}

function PostRow({ post }: { post: TextPost }) {
  return (
    <Card label={postKindLabel(post)}>
      <RichText value={post.body} className="text-base text-ink" />
      <PostAttachment post={post} />
      <Text className="text-sm text-muted">{formatFeedDate(post.publishedAt)}</Text>
    </Card>
  );
}

function OfferRow({ offer }: { offer: JobOffer }) {
  return (
    <Card label="Offre">
      <Text className="text-base font-bold text-ink">{offer.title}</Text>
      <Text className="text-sm text-muted">
        {offer.trade} · {offer.city} · {offer.contract}
      </Text>
    </Card>
  );
}

function EmptyFeed() {
  return <Text className="mt-4 text-base text-muted">Aucune publication pour cette page.</Text>;
}
