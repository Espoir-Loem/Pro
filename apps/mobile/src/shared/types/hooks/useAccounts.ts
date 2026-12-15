import type { Account, AccountInput, AccountRole, AnimalKind, PostInput, TextPost } from "../index";
import type { JobsState } from "./useJobOffers";

export type AccountsState = {
  accounts: Account[];
  activeId: string;
  activeAccount: Account;
  activePosts: TextPost[];
  postsFor: (accountId: string) => TextPost[];
  switchAccount: (id: string) => void;
  createAccount: (input: AccountInput) => Account | null;
  createPage: (parentId: string, input: AccountInput) => Account | null;
  changeRole: (accountId: string, role: AccountRole) => void;
  changeMascot: (accountId: string, mascot: AnimalKind) => void;
  jobs: JobsState;
  canPublish: boolean;
  publishPost: (input: PostInput) => boolean;
};

export type AccountStore = {
  accounts: Account[];
  activeId: string;
  switchAccount: (id: string) => void;
  createAccount: (input: AccountInput) => Account | null;
  createPage: (parentId: string, input: AccountInput) => Account | null;
  changeRole: (accountId: string, role: AccountRole) => void;
  changeMascot: (accountId: string, mascot: AnimalKind) => void;
};

export type PostStore = { posts: TextPost[]; publishPost: (input: PostInput) => boolean };

export type SetAccounts = (update: (current: Account[]) => Account[]) => void;

export type SetActiveId = (id: string) => void;

export type SetPosts = (update: (current: TextPost[]) => TextPost[]) => void;

export type AccountTools = {
  accounts: Account[];
  setAccounts: SetAccounts;
  setActiveId: SetActiveId;
};

export type AccountStateInput = {
  store: AccountStore;
  postStore: PostStore;
  jobs: JobsState;
  activeAccount: Account;
};
