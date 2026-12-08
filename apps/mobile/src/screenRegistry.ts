import type { ComponentType } from "react";
import { EventScreen } from "./screens/EventScreen";
import { FeedScreen } from "./screens/FeedScreen";
import { JobScreen } from "./screens/JobScreen";
import { MessagesScreen } from "./screens/MessagesScreen";
import { NotificationScreen } from "./screens/NotificationScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { SearchScreen } from "./screens/SearchScreen";
import type { TabKey } from "./types";

export const screenRegistry: Record<TabKey, ComponentType> = {
  feed: FeedScreen,
  job: JobScreen,
  add: FeedScreen,
  chat: MessagesScreen,
  event: EventScreen,
  search: SearchScreen,
  notifications: NotificationScreen,
  profile: ProfileScreen,
};
