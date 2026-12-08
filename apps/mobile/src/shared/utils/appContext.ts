import { createContext } from "react";
import type { AppState } from "../types/hooks/useAppState";

export const AppStateContext = createContext<AppState | null>(null);
