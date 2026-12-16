import { View } from "react-native";
import { Slot, usePathname, useRouter } from "expo-router";
import { BrandHeader } from "../../src/shared/components/BrandHeader";
import { ScaleHost } from "../../src/shared/components/ScaleHost";
import { TabBar } from "../../src/shared/components/TabBar";
import { useApp } from "../../src/shared/hooks/useApp";
import { isSecondaryTab, pathOfTab, tabOfPath } from "../../src/shared/utils/routes";
import type { TabKey } from "../../src/shared/types";

export default function TabsLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { scope, changeScope, openAdd } = useApp();
  const active = tabOfPath(pathname);
  const addOpen = pathname.startsWith("/create");
  const changeTab = (tab: TabKey) => {
    if (tab === "add") return openAdd();
    if (isSecondaryTab(tab)) return router.push(pathOfTab(tab));
    router.replace(pathOfTab(tab));
  };
  return (
    <View className="flex-1 items-center bg-backdrop">
      <ScaleHost scaled={addOpen} className="flex-1 w-full max-w-107.5 bg-canvas">
        <BrandHeader
          active={active}
          onChange={changeTab}
          scope={scope}
          onScopeChange={changeScope}
        />
        <Slot />
        <TabBar active={addOpen ? "add" : active} onChange={changeTab} />
      </ScaleHost>
    </View>
  );
}
