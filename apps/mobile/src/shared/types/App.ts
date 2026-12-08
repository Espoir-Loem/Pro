import type { ShellNavigation } from "./hooks/useShellNavigation";
import type { AccountsState } from "./hooks/useAccounts";

export type ShellContentProps = ShellNavigation & { accounts: AccountsState };
