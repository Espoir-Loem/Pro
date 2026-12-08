import { useCallback, useState } from "react";
import { initialTab } from "../utils/initialTab";
import type { FeedScope, TabKey } from "../types";
import type { SetTab, SetAddOpen, ShellNavigation } from "../types/hooks/useShellNavigation";

export function useShellNavigation(): ShellNavigation {
  const [tab, setTab] = useState<TabKey>(initialTab);
  const [addOpen, setAddOpen] = useState(tab === "add");
  const [scope, setScope] = useState<FeedScope>("for-you");
  return { tab, addOpen, scope, changeScope: setScope, ...useTabActions(tab, setTab, setAddOpen) };
}

function useTabActions(tab: TabKey, setTab: SetTab, setAddOpen: SetAddOpen) {
  const changeTab = useCallback((next: TabKey) => navigate(next, setTab, setAddOpen), []);
  const closeAdd = useCallback(() => closeAddSheet(tab, setTab, setAddOpen), [tab]);
  return { changeTab, closeAdd };
}

function navigate(nextTab: TabKey, setTab: SetTab, setAddOpen: SetAddOpen) {
  setAddOpen(nextTab === "add");
  if (nextTab !== "add") setTab(nextTab);
}

function closeAddSheet(tab: TabKey, setTab: SetTab, setAddOpen: SetAddOpen) {
  setAddOpen(false);
  if (tab === "add") setTab("feed");
}
