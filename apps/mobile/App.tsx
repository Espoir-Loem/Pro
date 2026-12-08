import "./global.css";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "./src/components/AddSheet";
import { BrandHeader } from "./src/components/BrandHeader";
import { TabBar } from "./src/components/TabBar";
import { useAccounts } from "./src/hooks/useAccounts";
import type { AccountsState } from "./src/hooks/useAccounts";
import { screenRegistry } from "./src/screenRegistry";
import type { ShellNavigation } from "./src/useShellNavigation";
import { useShellNavigation } from "./src/useShellNavigation";
import type { TabKey } from "./src/types";

function ScreenFor({ tab, accounts }: { tab: TabKey; accounts: AccountsState }) {
  const Screen = screenRegistry[tab];
  return <Screen accounts={accounts} />;
}

function Shell({ navigation, accounts }: { navigation: ShellNavigation; accounts: AccountsState }) {
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellContent {...navigation} accounts={accounts} />
      </View>
    </View>
  );
}

type ShellContentProps = ShellNavigation & { accounts: AccountsState };

function ShellContent(props: ShellContentProps) {
  return (
    <>
      <ShellHeader {...props} />
      <ShellAddSheet {...props} />
    </>
  );
}

function ShellHeader({ tab, addOpen, changeTab, accounts }: ShellContentProps) {
  return (
    <>
      <BrandHeader active={tab} onChange={changeTab} />
      <ScreenFor tab={tab} accounts={accounts} />
      <TabBar active={addOpen ? "add" : tab} onChange={changeTab} />
    </>
  );
}

function ShellAddSheet({ addOpen, closeAdd, accounts }: ShellContentProps) {
  return <AddSheet {...addSheetProps(addOpen, closeAdd, accounts)} />;
}

function addSheetProps(addOpen: boolean, closeAdd: () => void, accounts: AccountsState) {
  return {
    visible: addOpen,
    onClose: closeAdd,
    accountName: accounts.activeAccount.name,
    canPublish: accounts.canPublish,
    onPublishText: accounts.publishText,
  };
}

export default function App() {
  const navigation = useShellNavigation();
  const accounts = useAccounts();
  return (
    <SafeAreaProvider>
      <Shell navigation={navigation} accounts={accounts} />
    </SafeAreaProvider>
  );
}
