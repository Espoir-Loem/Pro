import type { ShellNavigation } from "./hooks/useShellNavigation";
import type { AccountsState } from "./hooks/useAccounts";
import type { SocialState } from "./hooks/useSocial";

export type ShellContentProps = ShellNavigation & {
  accounts: AccountsState;
  social: SocialState;
};

export type ShellProps = {
  navigation: ShellNavigation;
  accounts: AccountsState;
  social: SocialState;
};
