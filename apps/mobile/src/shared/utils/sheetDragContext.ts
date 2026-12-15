import { createContext } from "react";
import type { SheetContextValue } from "../types/hooks/useSheetMotion";

/** Drag configuration and animated close shared by the open sheet, null outside a sheet. */
export const SheetDragContext = createContext<SheetContextValue | null>(null);
