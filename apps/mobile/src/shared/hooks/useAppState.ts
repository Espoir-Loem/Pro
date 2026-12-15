import { useState } from "react";
import { router } from "expo-router";
import type { FeedScope } from "../types";
import type { AppState } from "../types/hooks/useAppState";
import { useAccounts } from "./useAccounts";
import { useEvents } from "./useEvents";
import { useSocial } from "./useSocial";

export function useAppState(): AppState {
  const accounts = useAccounts();
  const social = useSocial(accounts.activeAccount);
  const events = useEvents(accounts.activeAccount.name);
  const [scope, setScope] = useState<FeedScope>("for-you");
  const openAdd = () => router.push("/create");
  return { accounts, social, events, scope, changeScope: setScope, addOpen: false, openAdd };
}
