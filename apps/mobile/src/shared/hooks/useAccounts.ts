import { useCallback, useState } from "react";
import {
  accountPosts,
  assignMascot,
  assignRole,
  checkAccountInput,
  organizationAccount,
  pageAccount,
  personalAccount,
} from "../utils/accounts";
import { canPublish } from "../utils/permissions";
import { accounts as seedAccounts, textPosts as seedPosts } from "../data";
import { checkTextPost, makeTextPost } from "../utils/textPost";
import type { Account, AccountInput, AccountRole, AnimalKind, PostInput, TextPost } from "../types";
import { useJobOffers } from "./useJobOffers";
import type { JobsState } from "../types/hooks/useJobOffers";
import { nextId } from "../utils/identity";
import { nextMascot } from "../utils/mascot";
import type {
  AccountsState,
  AccountStore,
  PostStore,
  SetAccounts,
  SetActiveId,
  SetPosts,
  AccountTools,
  AccountStateInput,
} from "../types/hooks/useAccounts";

export function useAccounts(): AccountsState {
  const store = useAccountStore();
  const postStore = usePostStore(store.activeId);
  const activeAccount = activeOf(store);
  const jobs = useJobOffers(activeAccount);
  return accountState({ store, postStore, jobs, activeAccount });
}

function useAccountStore(): AccountStore {
  const [accounts, setAccounts] = useState<Account[]>(seedAccounts);
  const [activeId, setActiveId] = useState(seedAccounts[0].id);
  const tools = { accounts, setAccounts, setActiveId };
  const switchAccount = useSwitch(accounts, activeId, setActiveId);
  const creators = useCreators(tools);
  const changeRole = useSetRole(setAccounts);
  const changeMascot = useSetMascot(setAccounts);
  return { accounts, activeId, switchAccount, ...creators, changeRole, changeMascot };
}

function useCreators(tools: AccountTools) {
  const createAccount = useCreateAccount(tools);
  const createPage = useCreatePage(tools);
  return { createAccount, createPage };
}

function usePostStore(activeId: string): PostStore {
  const [posts, setPosts] = useState<TextPost[]>(seedPosts);
  const publishPost = useCallback(
    (input: PostInput) => addPost(input, activeId, posts, setPosts),
    [activeId, posts, setPosts],
  );
  return { posts, publishPost };
}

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
    postsFor: (accountId: string) => accountPosts(postStore.posts, accountId),
    canPublish: canPublish(activeAccount),
    publishPost: postStore.publishPost,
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

function useCreateAccount(tools: AccountTools) {
  return useCallback((input: AccountInput) => addAccount(input, tools), [tools]);
}

function useCreatePage(tools: AccountTools) {
  return useCallback(
    (parentId: string, input: AccountInput) => addPage(parentId, input, tools),
    [tools],
  );
}

function useSetMascot(setAccounts: SetAccounts) {
  return useCallback(
    (accountId: string, mascot: AnimalKind) =>
      setAccounts((current) => assignMascot(current, accountId, mascot)),
    [setAccounts],
  );
}

function useSetRole(setAccounts: SetAccounts) {
  return useCallback(
    (accountId: string, role: AccountRole) =>
      setAccounts((current) => assignRole(current, accountId, role)),
    [setAccounts],
  );
}

function addAccount(input: AccountInput, tools: AccountTools): Account | null {
  const { accounts, setAccounts, setActiveId } = tools;
  if (!checkAccountInput(input).ok) return null;
  const id = nextId("a", accountIds(accounts));
  const account = withOrganizationMascot(buildAccount(input, id), accounts);
  setAccounts((current) => [...current, account]);
  setActiveId(account.id);
  return account;
}

function accountIds(accounts: Account[]): string[] {
  return accounts.map((account) => account.id);
}

function withOrganizationMascot(account: Account, accounts: Account[]): Account {
  if (account.kind !== "organization") return account;
  return { ...account, mascot: nextMascot(accounts) };
}

function buildAccount(input: AccountInput, id: string) {
  if (input.kind === "personal") return personalAccount(input, id);
  return organizationAccount(input, id);
}

function addPage(parentId: string, input: AccountInput, tools: AccountTools): Account | null {
  const { accounts, setAccounts, setActiveId } = tools;
  const parent = accounts.find((account) => account.id === parentId);
  if (!parent || !checkAccountInput(input).ok) return null;
  const id = nextId("a", accountIds(accounts));
  const page = withOrganizationMascot(pageAccount(parent, input, id), accounts);
  setAccounts((current) => [...current, page]);
  setActiveId(page.id);
  return page;
}

function addPost(input: PostInput, accountId: string, posts: TextPost[], setPosts: SetPosts) {
  const check = checkTextPost(input.body);
  if (!check.ok) return false;
  const post = newPost({ ...input, body: check.body }, accountId, posts);
  setPosts((current) => [post, ...current]);
  return true;
}

function newPost(input: PostInput, accountId: string, posts: TextPost[]): TextPost {
  return makeTextPost(input, accountId, nextId("t", postIds(posts)), new Date().toISOString());
}

function postIds(posts: TextPost[]): string[] {
  return posts.map((post) => post.id);
}
