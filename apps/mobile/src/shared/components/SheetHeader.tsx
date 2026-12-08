import { View } from "react-native";
import { sheetHeaderClass } from "../utils/sheet";
import { SheetCloseButton } from "./SheetCloseButton";
import type { Props } from "../types/components/SheetHeader";

export function SheetHeader({ children, onClose }: Props) {
  return (
    <View className={sheetHeaderClass(children !== undefined)}>
      {children}
      <SheetCloseButton onClose={onClose} />
    </View>
  );
}
