import { use } from "react";
import type { ReactNode } from "react";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import { SheetDragContext } from "../utils/sheetDragContext";
import type { SheetDragConfig } from "../types/hooks/useSheetMotion";

export function SheetDragZone({ children }: { children: ReactNode }) {
  const sheet = use(SheetDragContext);
  if (sheet === null) return children;
  return <ActiveDragZone config={sheet.drag}>{children}</ActiveDragZone>;
}

function ActiveDragZone({ config, children }: { config: SheetDragConfig; children: ReactNode }) {
  const gesture = usePanGesture(config);
  return <GestureDetector gesture={gesture}>{children}</GestureDetector>;
}
