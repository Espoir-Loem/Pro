import "../global.css";
import { useState } from "react";
import { View } from "react-native";
import { Slot, usePathname, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "../src/shared/components/AddSheet";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";
import { BackHeader } from "../src/shared/components/BackHeader";
import { BrandHeader } from "../src/shared/components/BrandHeader";
import { TabBar } from "../src/shared/components/TabBar";
import { useApp } from "../src/shared/hooks/useApp";
import { addSheetProps } from "../src/shared/utils/addSheet";
import { isSecondaryPath, pathOfTab, secondaryTitle, tabOfPath } from "../src/shared/utils/routes";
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
    const path = pathOfTab(tab);
    if (isSecondaryPath(path)) return router.push(path);
    router.replace(path);
  };
  const active = tabOfPath(pathname);
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellHeader {...{ active, addOpen, changeTab, pathname }} />
        <AddSheetRoute addOpen={addOpen} onClose={() => setAddOpen(false)} />
      </View>
    </View>
  );
}

function ShellHeader({ active, addOpen, changeTab, pathname }: ShellHeaderProps) {
  const { scope, changeScope } = useApp();
  const router = useRouter();
  const back = () => (router.canGoBack() ? router.back() : router.replace("/"));
  if (isSecondaryPath(pathname)) {
    return (
      <>
        <BackHeader title={secondaryTitle(pathname)} onBack={back} />
        <Slot />
      </>
    );
  }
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
