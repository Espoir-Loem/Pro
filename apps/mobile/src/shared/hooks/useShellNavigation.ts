import { useCallback, useState } from "react";
import { initialTab } from "../utils/initialTab";
import type { TabKey } from "../types";
import type { SetTab, SetAddOpen, ShellNavigation } from "../types/hooks/useShellNavigation";

export function useShellNavigation(): ShellNavigation {
  const [tab, setTab] = useState<TabKey>(initialTab);
  const [addOpen, setAddOpen] = useState(tab === "add");
  return {
    tab,
    addOpen,
    changeTab: useCallback((next: TabKey) => navigate(next, setTab, setAddOpen), []),
    closeAdd: useCallback(() => closeAddSheet(tab, setTab, setAddOpen), [tab]),
  };
}

function navigate(nextTab: TabKey, setTab: SetTab, setAddOpen: SetAddOpen) {
  setAddOpen(nextTab === "add");
  if (nextTab !== "add") setTab(nextTab);
}

function closeAddSheet(tab: TabKey, setTab: SetTab, setAddOpen: SetAddOpen) {
  setAddOpen(false);
  if (tab === "add") setTab("feed");
}
