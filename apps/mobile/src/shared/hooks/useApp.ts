import { useContext } from "react";
import type { AppState } from "../types/hooks/useAppState";
import { AppStateContext } from "../utils/appContext";

export function useApp(): AppState {
  const value = useContext(AppStateContext);
  if (value === null) throw new Error("AppStateProvider manquant");
  return value;
}
