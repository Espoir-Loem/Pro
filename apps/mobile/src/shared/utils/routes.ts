import type { TabKey } from "../types";
import type { RouteEntry } from "../types/utils/routes";

export const routes: RouteEntry[] = [
  { tab: "feed", path: "/" },
  { tab: "job", path: "/job" },
  { tab: "profile", path: "/profile" },
  { tab: "event", path: "/event" },
  { tab: "search", path: "/search" },
  { tab: "chat", path: "/chat" },
  { tab: "notifications", path: "/notifications" },
];

export function pathOfTab(tab: TabKey): string {
  return routes.find((route) => route.tab === tab)?.path ?? "/";
}

export function tabOfPath(pathname: string): TabKey {
  return routes.find((route) => route.path === pathname)?.tab ?? "feed";
}
