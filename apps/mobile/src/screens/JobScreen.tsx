import { useState } from "react";
import { View } from "react-native";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { JobOfferCard, JobOfferEmpty } from "../shared/components/JobOfferCard";
import { JobFilterBar } from "../shared/components/JobFilterBar";
import { JobFilterSheet } from "../shared/components/JobFilterSheet";
import { JobOfferSheet } from "../shared/components/JobOfferSheet";
import { useApp } from "../shared/hooks/useApp";
import { useJobFilters } from "../shared/hooks/useJobFilters";
import type { AccountsState } from "../shared/types/hooks/useAccounts";
import { filterOffers, jobEmptyLabel } from "../shared/utils/jobFilters";
import { offerPageName, sortOffers } from "../shared/utils/jobs";
import type { ViewProps, ListProps, SheetProps, RowProps } from "../shared/types/screens/JobScreen";

export function JobScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { accounts } = useApp();
  const filters = useJobFilters();
  return <JobView {...{ accounts, filters, selectedId, onSelect: setSelectedId }} />;
}

function JobView({ accounts, filters, selectedId, onSelect }: ViewProps) {
  const offers = filterOffers(sortOffers(accounts.jobs.offers), filters.selected);
  const empty = jobEmptyLabel(filters.selected);
  return (
    <>
      <ScreenScroll>
        <JobFilterBar filters={filters} />
        <OfferList {...{ offers, empty, onOpen: onSelect, pages: accounts.accounts }} />
      </ScreenScroll>
      <JobSheet {...sheetProps(accounts, selectedId, onSelect)} />
      <JobFilterSheet picker={filters.picker} />
    </>
  );
}

function OfferList({ offers, empty, pages, onOpen }: ListProps) {
  if (offers.length === 0) return <JobOfferEmpty label={empty} />;
  return (
    <View className="mt-4 gap-6">
      {offers.map((offer) => (
        <OfferRow key={offer.id} offer={offer} pages={pages} onOpen={onOpen} />
      ))}
    </View>
  );
}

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
