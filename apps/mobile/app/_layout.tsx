import "../global.css";
import { useState } from "react";
import { View } from "react-native";
import { Slot, usePathname, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "../src/shared/components/AddSheet";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";
import { BrandHeader } from "../src/shared/components/BrandHeader";
import { TabBar } from "../src/shared/components/TabBar";
import { useApp } from "../src/shared/hooks/useApp";
import { addSheetProps } from "../src/shared/utils/addSheet";
import { pathOfTab, tabOfPath } from "../src/shared/utils/routes";
import type { TabKey } from "../src/shared/types";
import type { AddSheetRouteProps, ShellHeaderProps } from "../src/shared/types/app/layout";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <Shell />
      </AppStateProvider>
    </SafeAreaProvider>
  );
}

function Shell() {
  const router = useRouter();
  const pathname = usePathname();
  const [addOpen, setAddOpen] = useState(false);
  const changeTab = (tab: TabKey) => {
    if (tab === "add") return setAddOpen(true);
    router.replace(pathOfTab(tab));
  };
  const active = tabOfPath(pathname);
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellHeader {...{ active, addOpen, changeTab }} />
        <AddSheetRoute addOpen={addOpen} onClose={() => setAddOpen(false)} />
      </View>
    </View>
  );
}

function ShellHeader({ active, addOpen, changeTab }: ShellHeaderProps) {
  const { scope, changeScope } = useApp();
  return (
    <>
      <BrandHeader active={active} onChange={changeTab} scope={scope} onScopeChange={changeScope} />
      <Slot />
      <TabBar active={addOpen ? "add" : active} onChange={changeTab} />
    </>
  );
}

function AddSheetRoute({ addOpen, onClose }: AddSheetRouteProps) {
  const { accounts, social } = useApp();
  return <AddSheet visible={addOpen} onClose={onClose} {...addSheetProps(accounts, social)} />;
}
