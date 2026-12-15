import { ScrollView, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { formatFeedDate } from "../utils/feedDate";
import { deadlineChipClass, offerTags } from "../utils/jobCard";
import { salaryLabel } from "../utils/jobSalary";
import { deadlineDate, deadlineLabel, deadlineTone } from "../utils/jobDeadline";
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
      <Text className="text-xl font-extrabold text-ink">Offre</Text>
    </SheetHeader>
  );
}

function OfferScroll({ offer, pageName }: { offer: JobOffer; pageName: string }) {
  return (
    <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-8">
      <OfferIdentity offer={offer} />
      <OfferDeadline deadline={offer.deadline} />
      <OfferMeta offer={offer} pageName={pageName} />
      <OfferBody offer={offer} />
    </ScrollView>
  );
}

function OfferIdentity({ offer }: { offer: JobOffer }) {
  return (
    <>
      <Text className="text-2xl font-extrabold text-ink">{offer.title}</Text>
      <Text className="text-base font-semibold text-accent-ink">{offer.trade}</Text>
      <Text className="text-lg font-extrabold text-ink">{salaryLabel(offer.salary)}</Text>
    </>
  );
}

function OfferMeta({ offer, pageName }: { offer: JobOffer; pageName: string }) {
  return (
    <View className="gap-1 rounded-[14px] border border-line bg-surface p-3" style={squircle}>
      <Text className="text-base font-semibold text-ink">{pageName}</Text>
      <OfferPlace offer={offer} />
      <OfferDate publishedAt={offer.publishedAt} />
    </View>
  );
}

function OfferPlace({ offer }: { offer: JobOffer }) {
  return (
    <Text className="text-sm text-muted">{[offer.city, ...offerTags(offer)].join(" · ")}</Text>
  );
}

function OfferDeadline({ deadline }: { deadline: string }) {
  const tone = deadlineTone(deadline, new Date());
  if (!deadlineDate(deadline)) return null;
  return (
    <View className="gap-0.5 rounded-[14px] bg-warm-soft p-3" style={squircle}>
      <Text className="text-sm text-muted">Date d'échéance</Text>
      <Text className={`text-[15px] ${deadlineChipClass(tone)}`}>
        {deadlineLabel(deadline, new Date())}
      </Text>
    </View>
  );
}

function OfferDate({ publishedAt }: { publishedAt: string }) {
  return <Text className="text-sm text-muted">Publiée le {formatFeedDate(publishedAt)}</Text>;
}

function OfferBody({ offer }: { offer: JobOffer }) {
  return <RichText value={offer.description} className="text-base text-ink" />;
}
