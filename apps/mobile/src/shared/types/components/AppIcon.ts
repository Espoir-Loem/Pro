import type { SymbolViewProps } from "expo-symbols";

export type SymbolName = SymbolViewProps["name"];

export type Props = {
  name: SymbolName;
  size?: number;
  tintColor?: string;
};

export type RenderProps = { size?: number; color?: string };
