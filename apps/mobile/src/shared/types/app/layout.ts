import type { TabKey } from "../index";
import type { TransitionBlurState } from "../hooks/useTransitionBlur";

export type ShellHeaderProps = {
  active: TabKey;
  addOpen: boolean;
  changeTab: (tab: TabKey) => void;
  back: () => void;
  pathname: string;
  blur: TransitionBlurState;
};

export type AddSheetRouteProps = { addOpen: boolean; onClose: () => void };

export type ShellTabBarProps = {
  active: TabKey;
  addOpen: boolean;
  changeTab: (tab: TabKey) => void;
  secondary: boolean;
};
