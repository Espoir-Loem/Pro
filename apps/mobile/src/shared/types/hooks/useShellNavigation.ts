import type { FeedScope, TabKey } from "../index";

export type SetTab = (tab: TabKey) => void;

export type SetAddOpen = (open: boolean) => void;

export type SetScope = (scope: FeedScope) => void;

export type ShellNavigation = {
  tab: TabKey;
  addOpen: boolean;
  changeTab: (tab: TabKey) => void;
  closeAdd: () => void;
  scope: FeedScope;
  changeScope: SetScope;
};
