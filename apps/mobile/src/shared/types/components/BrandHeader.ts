import type { SymbolViewProps } from "expo-symbols";
import type { TabKey } from "../index";

export type SymbolName = SymbolViewProps["name"];

export type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export type HeaderTab = {
  key: TabKey;
  label: string;
  icon: SymbolName;
  activeIcon?: SymbolName;
};

export type IconProps = {
  item: HeaderTab;
  active: TabKey;
  onChange: (tab: TabKey) => void;
};
