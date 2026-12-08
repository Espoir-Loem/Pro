import "../global.css";
import { useState } from "react";
import { Animated, View } from "react-native";
import { Stack, usePathname, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "../src/shared/components/AddSheet";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";
import { BrandHeader } from "../src/shared/components/BrandHeader";
import { TabBar } from "../src/shared/components/TabBar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTabBarMotion } from "../src/shared/hooks/useTabBarMotion";
import { fullBarHeight, tabBarStyle } from "../src/shared/utils/tabBar";
import { TransitionBlur } from "../src/shared/components/TransitionBlur";
import { useApp } from "../src/shared/hooks/useApp";
import { useTransitionBlur } from "../src/shared/hooks/useTransitionBlur";
import { addSheetProps } from "../src/shared/utils/addSheet";
import { isSecondaryPath, pathOfTab, secondaryTitle, tabOfPath } from "../src/shared/utils/routes";
import type { TabKey } from "../src/shared/types";
import type {
  AddSheetRouteProps,
  ShellHeaderProps,
  ShellTabBarProps,
} from "../src/shared/types/app/layout";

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
  const blur = useTransitionBlur();
  const changeTab = (tab: TabKey) => {
    blur.pulse();
    if (tab === "add") return setAddOpen(true);
    const path = pathOfTab(tab);
    if (isSecondaryPath(path)) return router.push(path);
    router.replace(path);
  };
  const back = () => {
    blur.pulse();
    if (router.canGoBack()) return router.back();
    router.replace("/");
  };
  const active = tabOfPath(pathname);
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellHeader {...{ active, addOpen, changeTab, back, pathname, blur }} />
        <AddSheetRoute addOpen={addOpen} onClose={() => setAddOpen(false)} />
      </View>
    </View>
  );
}

function ShellHeader({ active, addOpen, changeTab, back, pathname, blur }: ShellHeaderProps) {
  const { scope, changeScope } = useApp();
  const secondary = isSecondaryPath(pathname);
  return (
    <>
      <BrandHeader
        active={active}
        onChange={changeTab}
        scope={scope}
        onScopeChange={changeScope}
        onBack={secondary ? back : undefined}
        backTitle={secondary ? secondaryTitle(pathname) : undefined}
      />
      <View className="flex-1">
        <ShellStack />
        <TransitionBlur opacity={blur.opacity} />
      </View>
      <ShellTabBar {...{ active, addOpen, changeTab, secondary }} />
    </>
  );
}

function ShellTabBar({ active, addOpen, changeTab, secondary }: ShellTabBarProps) {
  const insets = useSafeAreaInsets();
  const progress = useTabBarMotion(!secondary);
  return (
    <Animated.View
      pointerEvents={secondary ? "none" : "auto"}
      style={tabBarStyle(progress, fullBarHeight(insets.bottom))}
    >
      <TabBar active={addOpen ? "add" : active} onChange={changeTab} />
    </Animated.View>
  );
}

function ShellStack() {
  return (
    <Stack screenOptions={stackOptions}>
      <Stack.Screen name="search" options={slideOptions} />
      <Stack.Screen name="chat" options={slideOptions} />
      <Stack.Screen name="notifications" options={slideOptions} />
    </Stack>
  );
}

const stackOptions = {
  headerShown: false,
  animation: "fade" as const,
  animationDuration: 120,
  contentStyle: { backgroundColor: "transparent" },
};

const slideOptions = { animation: "slide_from_right" as const, animationDuration: 120 };

function AddSheetRoute({ addOpen, onClose }: AddSheetRouteProps) {
  const { accounts, social } = useApp();
  return <AddSheet visible={addOpen} onClose={onClose} {...addSheetProps(accounts, social)} />;
}
