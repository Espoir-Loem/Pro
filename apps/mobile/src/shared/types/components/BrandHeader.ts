import type { SymbolViewProps } from "expo-symbols";
import type { FeedScope, FeedScopeOption, TabKey } from "../index";

export type SymbolName = SymbolViewProps["name"];

export type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
  scope: FeedScope;
  onScopeChange: (scope: FeedScope) => void;
  onBack?: (() => void) | undefined;
  backTitle?: string | undefined;
};

export type FeedScopeTabsProps = {
  scope: FeedScope;
  onScopeChange: (scope: FeedScope) => void;
};

export type FeedScopeTabProps = FeedScopeTabsProps & { item: FeedScopeOption };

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
