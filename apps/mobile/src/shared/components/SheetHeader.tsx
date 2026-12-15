import { View } from "react-native";
import { useSheetDismiss } from "../hooks/useSheetDismiss";
import { sheetHeaderClass } from "../utils/sheet";
import { SheetCloseButton } from "./SheetCloseButton";
import { SheetDragZone } from "./SheetDragZone";
import type { Props } from "../types/components/SheetHeader";

export function SheetHeader({ children, onClose }: Props) {
  const close = useSheetDismiss(onClose);
  return (
    <SheetDragZone>
      <View className={sheetHeaderClass(children !== undefined)}>
        {children}
        <SheetCloseButton onClose={close} />
      </View>
    </SheetDragZone>
  );
}
