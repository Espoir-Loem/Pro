import { Pressable, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { useToggle } from "../hooks/useToggle";
import { formatFeedDate } from "../utils/feedDate";
import { deadlineChipClass, offerTint } from "../utils/jobCard";
import { deadlineLabel, deadlineTone } from "../utils/jobDeadline";
import { salaryLabel } from "../utils/jobSalary";
import { colors } from "../utils/theme";
import type { JobOffer, SalaryRange } from "../types";
import type {
  OfferFooterProps,
  OfferPanelProps,
  Props,
  Toggle,
} from "../types/components/JobOfferCard";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";

export function JobOfferCard({ offer, pageName, onPress }: Props) {
  const saved = useToggle();
  return (
    <View className="gap-2">
      <View className="rounded-[26px] border border-line bg-surface p-1.5" style={squircle}>
        <Pressable {...cardProps(offer, pageName, onPress)}>
          <OfferPanel offer={offer} />
          <OfferFooter offer={offer} pageName={pageName} />
        </Pressable>
        <View className="absolute top-[22px] right-[22px]">
          <SaveButton saved={saved} />
        </View>
      </View>
      <DeadlineCard deadline={offer.deadline} />
    </View>
  );
}

function OfferPanel({ offer }: OfferPanelProps) {
  return (
    <View className={`gap-4 rounded-[22px] px-4 pt-4 pb-5 ${offerTint(offer.id)}`} style={squircle}>
      <View className="h-10 flex-row items-center pr-12">
        <SalaryChip salary={offer.salary} />
      </View>
      <Text className="text-[28px] leading-[34px] font-bold text-ink" numberOfLines={3}>
        {offer.title}
      </Text>
      <Text className="text-base leading-6 text-ink/70" numberOfLines={2}>
        {offer.description}
      </Text>
      <View className="flex-row flex-wrap gap-2">
        <OfferTag label={offer.contract} />
        <OfferTag label={offer.trade} />
      </View>
    </View>
  );
}

function SalaryChip({ salary }: { salary: SalaryRange }) {
  if (!salaryLabel(salary)) return null;
  return (
    <Text className="overflow-hidden rounded-full bg-surface px-3 py-1.5 text-sm font-extrabold text-ink">
      {salaryLabel(salary)}
    </Text>
  );
}

function DeadlineCard({ deadline }: { deadline: string }) {
  const tone = deadlineTone(deadline, new Date());
  if (!deadlineLabel(deadline, new Date())) return null;
  return (
    <View
      className="flex-row items-center gap-2 self-start rounded-[16px] border border-line bg-surface px-3.5 py-2.5"
      style={squircle}
    >
      <AppIcon name="calendar" size={16} tintColor={tone === "urgent" ? colors.warm : colors.ink} />
      <Text className="text-sm text-muted">Échéance</Text>
      <Text className={deadlineChipClass(tone)}>{deadlineLabel(deadline, new Date())}</Text>
    </View>
  );
}

function SaveButton({ saved }: { saved: Toggle }) {
  return (
    <Pressable {...saveProps(saved)}>
      <AppIcon name={saved.value ? "bookmark.fill" : "bookmark"} size={18} tintColor={colors.ink} />
    </Pressable>
  );
}

function OfferTag({ label }: { label: string }) {
  return (
    <Text className="overflow-hidden rounded-full bg-surface/70 px-3 py-1.5 text-sm font-semibold text-ink">
      {label}
    </Text>
  );
}

function OfferFooter({ offer, pageName }: OfferFooterProps) {
  return (
    <View className="flex-row items-center gap-3 px-2.5 pt-3 pb-1.5">
      <Avatar seed={pageName} size={36} />
      <View className="flex-1">
        <Text className="text-sm font-bold text-ink" numberOfLines={1}>
          {pageName}
        </Text>
        <Text className="text-sm text-muted" numberOfLines={1}>
          {`${offer.city} · ${formatFeedDate(offer.publishedAt)}`}
        </Text>
      </View>
      <View className="h-11 justify-center rounded-full bg-ink px-4">
        <Text className="text-base font-bold text-surface">Postuler</Text>
      </View>
    </View>
  );
}

function saveProps(saved: Toggle) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: saved.value ? "Retirer des offres enregistrées" : "Enregistrer l'offre",
    accessibilityState: { selected: saved.value },
    onPress: saved.toggle,
    hitSlop: 6,
    className: "h-10 w-10 items-center justify-center rounded-full bg-surface",
  };
}

function cardProps(offer: JobOffer, pageName: string, onPress: () => void) {
  const deadline = deadlineLabel(offer.deadline, new Date());
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: `${offer.title}, ${salaryLabel(offer.salary)}, ${offer.contract} à ${offer.city}, chez ${pageName}. ${deadline}`,
    onPress,
  };
}

export function JobOfferEmpty() {
  return (
    <View className="rounded-[26px] border border-line bg-surface p-5" style={squircle}>
      <Text className="text-base text-muted">Aucune offre affichée pour le moment.</Text>
    </View>
  );
}
