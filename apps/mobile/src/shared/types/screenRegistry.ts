import type { FeedScope } from "./index";
import type { AccountsState } from "./hooks/useAccounts";
import type { SocialState } from "./hooks/useSocial";

export type ScreenProps = { accounts: AccountsState; social: SocialState; scope: FeedScope };
