import type { AccountsState } from "../hooks/useAccounts";
import type { SocialState } from "../hooks/useSocial";
import type { AccountFormMode } from "../components/AccountFormSheet";

export type BodyProps = {
  state: AccountsState;
  social: SocialState;
  onCreate: (mode: AccountFormMode) => void;
};

export type FormProps = { mode: AccountFormMode | null; state: AccountsState; onClose: () => void };
