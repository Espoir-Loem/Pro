import type { SymbolViewProps } from "expo-symbols";
import type { TabKey } from "../index";

export type SymbolName = SymbolViewProps["name"];

export type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

export type TabDefinition = {
  key: TabKey;
  label: string;
  icon: SymbolName;
  activeIcon?: SymbolName | undefined;
  action?: boolean | undefined;
  showLabel?: boolean | undefined;
};

export type ItemProps = {
  tab: TabDefinition;
  active: boolean;
  onFeed: boolean;
  onChange: (tab: TabKey) => void;
};

export type TabContentProps = {
  tab: TabDefinition;
  active: boolean;
  onFeed: boolean;
};

export type VisualProps = {
  icon: SymbolName;
  activeIcon?: SymbolName | undefined;
  active: boolean;
  onFeed: boolean;
};
