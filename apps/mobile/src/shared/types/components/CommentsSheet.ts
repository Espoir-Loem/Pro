import type { SocialState } from "../hooks/useSocial";
import type { Video } from "../index";
import type { SheetTab, SheetTabDefinition } from "../utils/sheetTabs";

export type Props = { video: Video; visible: boolean; onClose: () => void; social: SocialState };

export type ContentProps = Props & { activeTab: SheetTab; onSelect: (tab: SheetTab) => void };

export type TabProps = {
  tab: SheetTabDefinition;
  active: boolean;
  onSelect: (tab: SheetTab) => void;
};
