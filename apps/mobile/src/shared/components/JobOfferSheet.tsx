import { ScrollView, Text, View } from "react-native";
import { formatFeedDate } from "../utils/feedDate";
import type { JobOffer } from "../types";
import { BottomSheet } from "./BottomSheet";
import { RichText } from "./RichText";
import { SheetHeader } from "./SheetHeader";
import type { Props } from "../types/components/JobOfferSheet";

export function JobOfferSheet({ offer, pageName, onClose }: Props) {
  if (offer === null) return null;
  return (
    <BottomSheet visible onClose={onClose}>
      <OfferHeader onClose={onClose} />
      <OfferScroll offer={offer} pageName={pageName} />
    </BottomSheet>
  );
}

function OfferHeader({ onClose }: { onClose: () => void }) {
  return (
    <SheetHeader onClose={onClose}>
      <Text className="text-[18px] font-extrabold text-ink">Offre</Text>
    </SheetHeader>
  );
}

function OfferScroll({ offer, pageName }: { offer: JobOffer; pageName: string }) {
  return (
    <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-8">
      <OfferIdentity offer={offer} />
      <OfferMeta offer={offer} pageName={pageName} />
      <OfferBody offer={offer} />
    </ScrollView>
  );
}

function OfferIdentity({ offer }: { offer: JobOffer }) {
  return (
    <>
      <Text className="text-[20px] font-extrabold text-ink">{offer.title}</Text>
      <Text className="text-[13px] font-semibold text-accent-ink">{offer.trade}</Text>
    </>
  );
}

function OfferMeta({ offer, pageName }: { offer: JobOffer; pageName: string }) {
  return (
    <View className="gap-1 rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[13px] font-semibold text-ink">{pageName}</Text>
      <OfferPlace offer={offer} />
      <OfferDate publishedAt={offer.publishedAt} />
    </View>
  );
}

function OfferPlace({ offer }: { offer: JobOffer }) {
  return (
    <Text className="text-[12px] text-muted">
      {offer.city} · {offer.contract}
    </Text>
  );
}

function OfferDate({ publishedAt }: { publishedAt: string }) {
  return <Text className="text-[12px] text-muted">Publiée le {formatFeedDate(publishedAt)}</Text>;
}

function OfferBody({ offer }: { offer: JobOffer }) {
  return <RichText value={offer.description} className="text-[14px] leading-[21px] text-ink" />;
}
