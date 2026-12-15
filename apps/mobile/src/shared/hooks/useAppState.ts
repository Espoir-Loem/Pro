import { useState } from "react";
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
  const [addOpen, setAddOpen] = useState(false);
  const openAdd = () => setAddOpen(true);
  const closeAdd = () => setAddOpen(false);
  return { accounts, social, events, scope, changeScope: setScope, addOpen, openAdd, closeAdd };
}
