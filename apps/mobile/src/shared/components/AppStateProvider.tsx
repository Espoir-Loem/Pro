import { useAppState } from "../hooks/useAppState";
import type { Props } from "../types/components/AppStateProvider";
import { AppStateContext } from "../utils/appContext";

export function AppStateProvider({ children }: Props) {
  const state = useAppState();
  return <AppStateContext.Provider value={state}>{children}</AppStateContext.Provider>;
}
