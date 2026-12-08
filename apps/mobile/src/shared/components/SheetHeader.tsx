import type { ReactNode } from "react";
import { View } from "react-native";
import { sheetHeaderClass } from "../utils/sheet";
import { SheetCloseButton } from "./SheetCloseButton";

type Props = { children?: ReactNode; onClose: () => void };

export function SheetHeader({ children, onClose }: Props) {
  return (
    <View className={sheetHeaderClass(children !== undefined)}>
      {children}
      <SheetCloseButton onClose={onClose} />
    </View>
  );
}
