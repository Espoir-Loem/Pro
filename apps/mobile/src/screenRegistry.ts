import type { ComponentType } from "react";
import type { AccountsState } from "./shared/hooks/useAccounts";
import { EventScreen } from "./screens/EventScreen";
import { FeedScreen } from "./screens/FeedScreen";
import { JobScreen } from "./screens/JobScreen";
import { MessagesScreen } from "./screens/MessagesScreen";
import { NotificationScreen } from "./screens/NotificationScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { SearchScreen } from "./screens/SearchScreen";
import type { TabKey } from "./shared/types";

export type ScreenProps = { accounts: AccountsState };

export const screenRegistry: Record<TabKey, ComponentType<ScreenProps>> = {
  feed: FeedScreen,
  job: JobScreen,
  add: FeedScreen,
  chat: MessagesScreen,
  event: EventScreen,
  search: SearchScreen,
  notifications: NotificationScreen,
  profile: ProfileScreen,
};
