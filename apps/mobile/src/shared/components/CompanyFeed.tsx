import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { RichText } from "./RichText";
import { formatFeedDate } from "../utils/feedDate";
import type { CompanyItem, JobOffer, TextPost, Video } from "../types";
import type { Props } from "../types/components/CompanyFeed";

export function CompanyFeed({ items }: Props) {
  if (items.length === 0) return <EmptyFeed />;
  return (
    <View className="mt-4 gap-2">
      <Text className="text-[14px] font-extrabold text-ink">Publications</Text>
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
    <View className="gap-1 rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[11px] font-extrabold tracking-[0.6px] text-accent-ink uppercase">
        {label}
      </Text>
      {children}
    </View>
  );
}

function VideoRow({ video }: { video: Video }) {
  return (
    <Card label="Vidéo">
      <Text className="text-[13px] leading-[18px] text-ink">{video.caption}</Text>
      <Text className="text-[11px] text-muted">{formatFeedDate(video.publishedAt)}</Text>
    </Card>
  );
}

function PostRow({ post }: { post: TextPost }) {
  return (
    <Card label="Texte">
      <RichText value={post.body} className="text-[13px] leading-[18px] text-ink" />
      <Text className="text-[11px] text-muted">{formatFeedDate(post.publishedAt)}</Text>
    </Card>
  );
}

function OfferRow({ offer }: { offer: JobOffer }) {
  return (
    <Card label="Offre">
      <Text className="text-[13px] font-bold text-ink">{offer.title}</Text>
      <Text className="text-[12px] text-muted">
        {offer.trade} · {offer.city} · {offer.contract}
      </Text>
    </Card>
  );
}

function EmptyFeed() {
  return <Text className="mt-4 text-[13px] text-muted">Aucune publication pour cette page.</Text>;
}
