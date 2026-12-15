import type { AccountsState } from "../types/hooks/useAccounts";
import type { EventsState } from "../types/hooks/useEvents";
import type { SocialState } from "../types/hooks/useSocial";

export function addSheetProps(accounts: AccountsState, social: SocialState, events: EventsState) {
  return {
    ...accountSheetFields(accounts),
    onPublishVideo: social.publishVideo,
    onPublishEvent: events.publishEvent,
  };
}

function accountSheetFields(accounts: AccountsState) {
  return { accountName: accounts.activeAccount.name, ...activeAccountFields(accounts) };
}

function activeAccountFields(accounts: AccountsState) {
  return {
    accountId: accounts.activeAccount.id,
    accountKind: accounts.activeAccount.kind,
    canPublish: accounts.canPublish,
    canPublishOffer: accounts.jobs.canPublishOffer,
    onPublishPost: accounts.publishPost,
    onPublishOffer: accounts.jobs.publishOffer,
  };
}
