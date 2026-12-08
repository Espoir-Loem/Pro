import "./global.css";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "./src/components/AddSheet";
import { BrandHeader } from "./src/components/BrandHeader";
import { TabBar } from "./src/components/TabBar";
import { screenRegistry } from "./src/screenRegistry";
import type { ShellNavigation } from "./src/useShellNavigation";
import { useShellNavigation } from "./src/useShellNavigation";
import type { TabKey } from "./src/types";

function ScreenFor({ tab }: { tab: TabKey }) {
  const Screen = screenRegistry[tab];
  return <Screen />;
}

function Shell({ navigation }: { navigation: ShellNavigation }) {
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellContent {...navigation} />
      </View>
    </View>
  );
}

function ShellContent({ tab, addOpen, changeTab, closeAdd }: ShellNavigation) {
  return (
    <>
      <BrandHeader active={tab} onChange={changeTab} />
      <ScreenFor tab={tab} />
      <TabBar active={addOpen ? "add" : tab} onChange={changeTab} />
      <AddSheet visible={addOpen} onClose={closeAdd} />
    </>
  );
}

export default function App() {
  const navigation = useShellNavigation();
  return (
    <SafeAreaProvider>
      <Shell navigation={navigation} />
    </SafeAreaProvider>
  );
}
