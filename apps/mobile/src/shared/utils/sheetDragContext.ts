import { createContext } from "react";
import type { SheetDragConfig } from "../types/hooks/useSheetMotion";

/** Pan configuration shared by every drag zone of the open sheet, null outside a sheet. */
export const SheetDragContext = createContext<SheetDragConfig | null>(null);
