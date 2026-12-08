import type { AccountsState } from "../types/hooks/useAccounts";
import type { SocialState } from "../types/hooks/useSocial";

export function addSheetProps(accounts: AccountsState, social: SocialState) {
  return { ...accountSheetFields(accounts), onPublishVideo: social.publishVideo };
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
    onPublishText: accounts.publishText,
    onPublishOffer: accounts.jobs.publishOffer,
  };
}
