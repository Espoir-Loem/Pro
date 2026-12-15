import type { FeedScope } from "../index";
import type { AccountsState } from "./useAccounts";
import type { EventsState } from "./useEvents";
import type { SocialState } from "./useSocial";

export type AppState = {
  accounts: AccountsState;
  social: SocialState;
  events: EventsState;
  scope: FeedScope;
  changeScope: (scope: FeedScope) => void;
  /** Always false: the add tab opens the create page instead of a sheet. */
  addOpen: boolean;
  openAdd: () => void;
};
