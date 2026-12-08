import type { FeedScope } from "../index";
import type { AccountsState } from "./useAccounts";
import type { SocialState } from "./useSocial";

export type AppState = {
  accounts: AccountsState;
  social: SocialState;
  scope: FeedScope;
  changeScope: (scope: FeedScope) => void;
  addOpen: boolean;
  openAdd: () => void;
  closeAdd: () => void;
};
