import "./global.css";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "./src/shared/components/AddSheet";
import { BrandHeader } from "./src/shared/components/BrandHeader";
import { TabBar } from "./src/shared/components/TabBar";
import { useAccounts } from "./src/shared/hooks/useAccounts";
import type { AccountsState } from "./src/shared/types/hooks/useAccounts";
import { screenRegistry } from "./src/screenRegistry";
import type { ShellNavigation } from "./src/shared/types/hooks/useShellNavigation";
import { useShellNavigation } from "./src/shared/hooks/useShellNavigation";
import type { TabKey } from "./src/shared/types";
import type { ShellContentProps } from "./src/shared/types/App";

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
  return { visible: addOpen, onClose: closeAdd, ...accountSheetFields(accounts) };
}

function accountSheetFields(accounts: AccountsState) {
  return { accountName: accounts.activeAccount.name, ...activeAccountFields(accounts) };
}

function activeAccountFields(accounts: AccountsState) {
  return {
    accountId: accounts.activeAccount.id,
    accountKind: accounts.activeAccount.kind,
    canPublish: accounts.canPublish,
    canPublishOffer: accounts.jobs.canPublishOffer,
    onPublishText: accounts.publishText,
    onPublishOffer: accounts.jobs.publishOffer,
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
