import type { AccountsState } from "../hooks/useAccounts";
import type { Account, JobOffer } from "../index";

export type Props = { accounts: AccountsState };

export type ViewProps = Props & {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export type ListProps = { offers: JobOffer[]; pages: Account[]; onOpen: (id: string) => void };

export type SheetProps = { offer: JobOffer | null; pageName: string; onClose: () => void };

export type RowProps = { offer: JobOffer; pages: Account[]; onOpen: (id: string) => void };
