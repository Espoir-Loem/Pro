import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { JobOffer } from "../types";
import type { Props } from "../types/components/JobOfferCard";

export function JobOfferCard({ offer, pageName, onPress }: Props) {
  return (
    <Pressable {...cardProps(onPress)}>
      <OfferTitles offer={offer} pageName={pageName} />
      <OfferPlace offer={offer} />
      <Text className="text-sm text-muted">{formatFeedDate(offer.publishedAt)}</Text>
    </Pressable>
  );
}

function OfferPlace({ offer }: { offer: JobOffer }) {
  return (
    <Text className="text-sm text-muted">
      {offer.trade} · {offer.city} · {offer.contract}
    </Text>
  );
}

function OfferTitles({ offer, pageName }: Omit<Props, "onPress">) {
  return (
    <>
      <Text className="text-lg font-extrabold text-ink">{offer.title}</Text>
      <Text className="text-sm font-semibold text-accent-ink">{pageName}</Text>
    </>
  );
}

function cardProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    onPress,
    className: "gap-1 rounded-[14px] border border-line bg-surface p-3",
  };
}

export function JobOfferEmpty() {
  return (
    <View className="rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-base text-muted">Aucune offre affichée pour le moment.</Text>
    </View>
  );
}
