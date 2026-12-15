import { View } from "react-native";
import { sheetHeaderClass } from "../utils/sheet";
import { SheetCloseButton } from "./SheetCloseButton";
import { SheetDragZone } from "./SheetDragZone";
import type { Props } from "../types/components/SheetHeader";

export function SheetHeader({ children, onClose }: Props) {
  return (
    <SheetDragZone>
      <View className={sheetHeaderClass(children !== undefined)}>
        {children}
        <SheetCloseButton onClose={onClose} />
      </View>
    </SheetDragZone>
  );
}
