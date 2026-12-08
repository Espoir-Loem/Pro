import type { SymbolName } from "../components/TabBar";

export type FeedActionKey = "like" | "comment" | "save" | "share";

export type FeedActionState = { liked: boolean; saved: boolean };

export type FeedAction = {
  key: FeedActionKey;
  icon: SymbolName;
  label: string;
  value: string;
  active: boolean;
};
