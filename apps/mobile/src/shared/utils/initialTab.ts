import { Platform } from "react-native";
import type { TabKey } from "../types";

const valid: TabKey[] = [
  "feed",
  "job",
  "add",
  "chat",
  "event",
  "search",
  "notifications",
  "profile",
];

export function initialTab(): TabKey {
  if (Platform.OS !== "web") return "feed";
  const value = new URLSearchParams(globalThis.location.search).get("tab");
  return valid.includes(value as TabKey) ? (value as TabKey) : "feed";
}
