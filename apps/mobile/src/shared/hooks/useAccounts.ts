import { useCallback, useState } from "react";
import {
  accountPosts,
  assignRole,
  canPublish,
  checkAccountInput,
  organizationAccount,
  pageAccount,
  personalAccount,
} from "../utils/accounts";
import { accounts as seedAccounts, textPosts as seedPosts } from "../data";
import { checkTextPost, makeTextPost } from "../utils/textPost";
import type { Account, AccountInput, AccountRole, TextPost } from "../types";
import { useJobOffers } from "./useJobOffers";
import type { JobsState } from "./useJobOffers";
import { useSequence } from "./useSequence";

export type AccountsState = ReturnType<typeof useAccounts>;
type AccountStore = ReturnType<typeof useAccountStore>;
type PostStore = ReturnType<typeof usePostStore>;
type SetAccounts = (update: (current: Account[]) => Account[]) => void;
type SetActiveId = (id: string) => void;
type SetPosts = (update: (current: TextPost[]) => TextPost[]) => void;
type NextId = (prefix: string) => string;
type StoreTools = { nextId: NextId; setAccounts: SetAccounts; setActiveId: SetActiveId };

export function useAccounts() {
  const store = useAccountStore();
  const postStore = usePostStore(store.activeId);
  const activeAccount = activeOf(store);
  const jobs = useJobOffers(activeAccount);
  return accountState({ store, postStore, jobs, activeAccount });
}

function useAccountStore() {
  const [accounts, setAccounts] = useState<Account[]>(seedAccounts);
  const [activeId, setActiveId] = useState(seedAccounts[0].id);
  const tools = { nextId: useSequence(), setAccounts, setActiveId };
  const switchAccount = useSwitch(accounts, activeId, setActiveId);
  const creators = useCreators(accounts, tools);
  const changeRole = useSetRole(setAccounts);
  return { accounts, activeId, switchAccount, ...creators, changeRole };
}

function useCreators(accounts: Account[], tools: StoreTools) {
  const createAccount = useCreateAccount(tools);
  const createPage = useCreatePage(accounts, tools);
  return { createAccount, createPage };
}

function usePostStore(activeId: string) {
  const [posts, setPosts] = useState<TextPost[]>(seedPosts);
  const nextId = useSequence();
  const publishText = useCallback(
    (raw: string) => addPost(raw, activeId, nextId, setPosts),
    [activeId, nextId],
  );
  return { posts, publishText };
}

type AccountStateInput = {
  store: AccountStore;
  postStore: PostStore;
  jobs: JobsState;
  activeAccount: Account;
};

function accountState({ store, postStore, jobs, activeAccount }: AccountStateInput) {
  return {
    ...store,
    ...accountPanels(postStore, jobs, activeAccount),
    activeAccount,
  };
}

function accountPanels(postStore: PostStore, jobs: JobsState, activeAccount: Account) {
  return {
    jobs,
    activePosts: accountPosts(postStore.posts, activeAccount.id),
    canPublish: canPublish(activeAccount),
    publishText: postStore.publishText,
  };
}

function activeOf({ accounts, activeId }: AccountStore): Account {
  return accounts.find((account) => account.id === activeId) ?? seedAccounts[0];
}

function useSwitch(
  accounts: Account[],
  activeId: string,
  setActiveId: SetActiveId,
): (id: string) => void {
  return useCallback(
    (id: string) => setActiveId(hasAccount(accounts, id) ? id : activeId),
    [accounts, activeId, setActiveId],
  );
}

function hasAccount(accounts: Account[], id: string) {
  return accounts.some((account) => account.id === id);
}

function useCreateAccount(tools: StoreTools) {
  return useCallback((input: AccountInput) => addAccount(input, tools), [tools]);
}

function useCreatePage(accounts: Account[], tools: StoreTools) {
  return useCallback(
    (parentId: string, input: AccountInput) => addPage({ accounts, parentId, input, tools }),
    [accounts, tools],
  );
}

function useSetRole(setAccounts: SetAccounts) {
  return useCallback(
    (accountId: string, role: AccountRole) =>
      setAccounts((current) => assignRole(current, accountId, role)),
    [setAccounts],
  );
}

function addAccount(input: AccountInput, tools: StoreTools): Account | null {
  if (!checkAccountInput(input).ok) return null;
  const account = buildAccount(input, tools.nextId("a"));
  tools.setAccounts((current) => [...current, account]);
  tools.setActiveId(account.id);
  return account;
}

function buildAccount(input: AccountInput, id: string) {
  if (input.kind === "personal") return personalAccount(input, id);
  return organizationAccount(input, id);
}

type PageInput = {
  accounts: Account[];
  parentId: string;
  input: AccountInput;
  tools: StoreTools;
};

function addPage({ accounts, parentId, input, tools }: PageInput): Account | null {
  const parent = accounts.find((account) => account.id === parentId);
  if (!parent || !checkAccountInput(input).ok) return null;
  const page = pageAccount(parent, input, tools.nextId("a"));
  tools.setAccounts((current) => [...current, page]);
  tools.setActiveId(page.id);
  return page;
}

function addPost(raw: string, accountId: string, nextId: NextId, setPosts: SetPosts): boolean {
  const check = checkTextPost(raw);
  if (!check.ok) return false;
  const post = makeTextPost(check.body, accountId, nextId("t"), new Date().toISOString());
  setPosts((current) => [post, ...current]);
  return true;
}
