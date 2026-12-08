import { useState } from "react";
import { Text, View } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { JobOfferCard, JobOfferEmpty } from "../shared/components/JobOfferCard";
import { JobOfferSheet } from "../shared/components/JobOfferSheet";
import type { AccountsState } from "../shared/hooks/useAccounts";
import { offerPageName, sortOffers } from "../shared/utils/jobs";
import type { Account, JobOffer } from "../shared/types";

type Props = { accounts: AccountsState };
type ViewProps = Props & { selectedId: string | null; onSelect: (id: string | null) => void };
type ListProps = { offers: JobOffer[]; pages: Account[]; onOpen: (id: string) => void };
type SheetProps = { offer: JobOffer | null; pageName: string; onClose: () => void };

export function JobScreen({ accounts }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return <JobView {...{ accounts, selectedId, onSelect: setSelectedId }} />;
}

function JobView({ accounts, selectedId, onSelect }: ViewProps) {
  const offers = sortOffers(accounts.jobs.offers);
  return (
    <>
      <ScreenScroll>
        <JobHeader count={offers.length} />
        <OfferList {...{ offers, onOpen: onSelect, pages: accounts.accounts }} />
      </ScreenScroll>
      <JobSheet {...sheetProps(accounts, selectedId, onSelect)} />
    </>
  );
}

function JobHeader({ count }: { count: number }) {
  return (
    <>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Job</Text>
      <Text className="mt-1 text-[13px] text-muted">
        {count} offre{count === 1 ? "" : "s"} locale{count === 1 ? "" : "s"} dans ce prototype.
      </Text>
    </>
  );
}

function OfferList({ offers, pages, onOpen }: ListProps) {
  if (offers.length === 0) return <JobOfferEmpty />;
  return (
    <View className="mt-3 gap-2">
      {offers.map((offer) => (
        <OfferRow key={offer.id} offer={offer} pages={pages} onOpen={onOpen} />
      ))}
    </View>
  );
}

type RowProps = { offer: JobOffer; pages: Account[]; onOpen: (id: string) => void };

function OfferRow({ offer, pages, onOpen }: RowProps) {
  const pageName = offerPageName(pages, offer.accountId);
  return <JobOfferCard offer={offer} pageName={pageName} onPress={() => onOpen(offer.id)} />;
}

function sheetProps(
  accounts: AccountsState,
  selectedId: string | null,
  onSelect: (id: string | null) => void,
): SheetProps {
  const onClose = () => onSelect(null);
  const offer = accounts.jobs.offers.find((item) => item.id === selectedId) ?? null;
  if (offer === null) return { offer: null, pageName: "", onClose };
  return { offer, pageName: offerPageName(accounts.accounts, offer.accountId), onClose };
}

function JobSheet({ offer, pageName, onClose }: SheetProps) {
  return <JobOfferSheet offer={offer} pageName={pageName} onClose={onClose} />;
}
