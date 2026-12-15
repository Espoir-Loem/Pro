import type { AccountsState } from "../hooks/useAccounts";
import type { JobFilters } from "../hooks/useJobFilters";
import type { Account, JobOffer } from "../index";

export type ViewProps = {
  accounts: AccountsState;
  filters: JobFilters;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export type ListProps = {
  offers: JobOffer[];
  empty: string;
  pages: Account[];
  onOpen: (id: string) => void;
};

export type SheetProps = { offer: JobOffer | null; pageName: string; onClose: () => void };

export type RowProps = { offer: JobOffer; pages: Account[]; onOpen: (id: string) => void };
