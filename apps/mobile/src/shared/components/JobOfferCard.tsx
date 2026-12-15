import { Pressable, Text, View } from "react-native";
import { squircle } from "../utils/squircle";
import { useToggle } from "../hooks/useToggle";
import { formatFeedDate } from "../utils/feedDate";
import { deadlineChipClass, offerTags, offerTint, saveButtonClass } from "../utils/jobCard";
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
import { HatchSeparator } from "./HatchSeparator";

export function JobOfferCard({ offer, pageName, onPress }: Props) {
  const saved = useToggle();
  return (
    <View>
      <View className="rounded-[26px] border border-line bg-surface p-1.5" style={squircle}>
        <Pressable {...cardProps(offer, pageName, onPress)}>
          <OfferPanel offer={offer} />
          <OfferFooter offer={offer} pageName={pageName} />
        </Pressable>
        <View className="absolute top-[26px] right-[26px]">
          <SaveButton saved={saved} />
        </View>
      </View>
      <HatchSeparator />
      <DeadlineCard deadline={offer.deadline} />
    </View>
  );
}

function OfferPanel({ offer }: OfferPanelProps) {
  return (
    <View
      className={`min-h-[340px] rounded-[22px] px-5 pt-5 pb-6 ${offerTint(offer.id)}`}
      style={squircle}
    >
      <View className="h-11 flex-row items-center pr-14">
        <SalaryChip salary={offer.salary} />
      </View>
      <View className="flex-1" />
      <Text
        className="mt-8 text-[40px] leading-[42px] font-extrabold tracking-[-1.2px] text-ink"
        numberOfLines={3}
      >
        {offer.title}
      </Text>
      <Text className="mt-3 text-[16px] leading-[23px] text-ink/65" numberOfLines={2}>
        {offer.description}
      </Text>
      <View className="mt-5 flex-row flex-wrap gap-2">
        {offerTags(offer).map((tag) => (
          <OfferTag key={tag} label={tag} />
        ))}
      </View>
    </View>
  );
}

function SalaryChip({ salary }: { salary: SalaryRange }) {
  if (!salaryLabel(salary)) return null;
  return (
    <View className="rounded-full border border-ink/20 px-3.5 py-2">
      <Text className="text-[15px] font-extrabold tracking-[-0.2px] text-ink">
        {salaryLabel(salary)}
      </Text>
    </View>
  );
}

function DeadlineCard({ deadline }: { deadline: string }) {
  const tone = deadlineTone(deadline, new Date());
  if (!deadlineLabel(deadline, new Date())) return null;
  return (
    <View
      className="w-[90%] flex-row items-center gap-2 self-center rounded-[16px] border border-line bg-surface px-4 py-2.5"
      style={squircle}
    >
      <AppIcon
        name="calendar"
        size={14}
        tintColor={tone === "urgent" ? colors.warm : colors.muted}
      />
      <Text className="flex-1 text-xs text-muted">Date d'échéance</Text>
      <Text className={`text-xs ${deadlineChipClass(tone)}`}>
        {deadlineLabel(deadline, new Date())}
      </Text>
    </View>
  );
}

function SaveButton({ saved }: { saved: Toggle }) {
  return (
    <Pressable {...saveProps(saved)}>
      <AppIcon
        name={saved.value ? "bookmark.fill" : "bookmark"}
        size={18}
        tintColor={saved.value ? colors.surface : colors.ink}
      />
    </Pressable>
  );
}

function OfferTag({ label }: { label: string }) {
  return (
    <View className="rounded-full border border-ink/20 px-3.5 py-1.5">
      <Text className="text-[15px] font-semibold text-ink">{label}</Text>
    </View>
  );
}

function OfferFooter({ offer, pageName }: OfferFooterProps) {
  return (
    <View className="flex-row items-center gap-3 px-3 pt-3.5 pb-2">
      <Avatar seed={pageName} size={42} />
      <View className="flex-1">
        <Text className="text-[15px] font-bold text-ink" numberOfLines={1}>
          {pageName}
        </Text>
        <Text className="text-[13px] text-muted" numberOfLines={1}>
          {`${offer.city} · ${formatFeedDate(offer.publishedAt)}`}
        </Text>
      </View>
      <View className="h-12 justify-center rounded-full bg-ink px-5">
        <Text className="text-[15px] font-bold text-surface">Postuler</Text>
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
    className: saveButtonClass(saved.value),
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
