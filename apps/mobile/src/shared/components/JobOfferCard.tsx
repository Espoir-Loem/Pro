import { Pressable, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import { colors } from "../utils/theme";
import type { JobOffer } from "../types";
import type { Props, OfferFactProps } from "../types/components/JobOfferCard";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";

export function JobOfferCard({ offer, pageName, onPress }: Props) {
  return (
    <Pressable {...cardProps(offer, pageName, onPress)}>
      <OfferHead offer={offer} />
      <Text className="text-xl leading-7 font-extrabold text-ink" numberOfLines={2}>
        {offer.title}
      </Text>
      <Text className="text-base leading-6 text-muted" numberOfLines={3}>
        {offer.description}
      </Text>
      <View className="flex-row flex-wrap gap-x-4 gap-y-1.5">
        <OfferFact icon="mappin" label={offer.city} />
        <OfferFact icon="briefcase" label={offer.trade} />
      </View>
      <OfferCompany pageName={pageName} />
    </Pressable>
  );
}

function OfferHead({ offer }: { offer: JobOffer }) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="rounded-full bg-accent-soft px-3 py-1">
        <Text className="text-sm font-bold text-accent-ink">{offer.contract}</Text>
      </View>
      <Text className="text-sm text-muted">{formatFeedDate(offer.publishedAt)}</Text>
    </View>
  );
}

function OfferFact({ icon, label }: OfferFactProps) {
  return (
    <View className="flex-row items-center gap-1.5">
      <AppIcon name={icon} size={16} tintColor={colors.muted} />
      <Text className="text-sm font-semibold text-ink">{label}</Text>
    </View>
  );
}

function OfferCompany({ pageName }: { pageName: string }) {
  return (
    <View className="flex-row items-center gap-2 border-t border-line pt-3">
      <Avatar seed={pageName} size={24} />
      <Text className="flex-1 text-sm text-muted" numberOfLines={1}>
        {pageName}
      </Text>
    </View>
  );
}

function cardProps(offer: JobOffer, pageName: string, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `${offer.title}, ${offer.contract} à ${offer.city}, chez ${pageName}`,
    onPress,
    className: "gap-3 rounded-[18px] border border-line bg-surface p-4",
  };
}

export function JobOfferEmpty() {
  return (
    <View className="rounded-[18px] border border-line bg-surface p-4">
      <Text className="text-base text-muted">Aucune offre affichée pour le moment.</Text>
    </View>
  );
}
