import type { AccountsState } from "../hooks/useAccounts";
import type { AccountFormMode } from "../components/AccountFormSheet";

export type Props = { accounts: AccountsState };

export type BodyProps = { state: AccountsState; onCreate: (mode: AccountFormMode) => void };

export type FormProps = { mode: AccountFormMode | null; state: AccountsState; onClose: () => void };
