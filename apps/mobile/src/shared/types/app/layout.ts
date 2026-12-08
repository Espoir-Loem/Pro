import type { TabKey } from "../index";

export type ShellHeaderProps = {
  active: TabKey;
  addOpen: boolean;
  changeTab: (tab: TabKey) => void;
  pathname: string;
};

export type AddSheetRouteProps = { addOpen: boolean; onClose: () => void };
