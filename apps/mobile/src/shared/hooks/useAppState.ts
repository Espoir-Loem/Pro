import { useState } from "react";
import type { FeedScope } from "../types";
import type { AppState } from "../types/hooks/useAppState";
import { useAccounts } from "./useAccounts";
import { useSocial } from "./useSocial";

export function useAppState(): AppState {
  const accounts = useAccounts();
  const social = useSocial(accounts.activeAccount);
  const [scope, setScope] = useState<FeedScope>("for-you");
  return { accounts, social, scope, changeScope: setScope };
}
