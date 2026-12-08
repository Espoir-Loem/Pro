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

const personPrefix = "/person/";
const companyPrefix = "/company/";

const secondaryTitles: Record<string, string> = {
  "/search": "Search",
  "/chat": "Chat",
  "/notifications": "Notifications",
};

export function isSecondaryPath(pathname: string): boolean {
  return (
    pathname.startsWith(personPrefix) ||
    pathname.startsWith(companyPrefix) ||
    pathname in secondaryTitles
  );
}

export function secondaryTitle(pathname: string): string {
  const prefix = pathname.startsWith(personPrefix) ? personPrefix : companyPrefix;
  if (pathname.startsWith(prefix)) return decodeURIComponent(pathname.slice(prefix.length));
  return secondaryTitles[pathname] ?? "";
}

export function pathOfTab(tab: TabKey): string {
  return routes.find((route) => route.tab === tab)?.path ?? "/";
}

export function tabOfPath(pathname: string): TabKey {
  return routes.find((route) => route.path === pathname)?.tab ?? "feed";
}
