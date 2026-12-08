import "./global.css";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "./src/shared/components/AddSheet";
import { BrandHeader } from "./src/shared/components/BrandHeader";
import { TabBar } from "./src/shared/components/TabBar";
import { useAccounts } from "./src/shared/hooks/useAccounts";
import { useShellNavigation } from "./src/shared/hooks/useShellNavigation";
import { useSocial } from "./src/shared/hooks/useSocial";
import { screenRegistry } from "./src/screenRegistry";
import type { TabKey } from "./src/shared/types";
import type { ShellContentProps, ShellProps } from "./src/shared/types/App";
import type { AccountsState } from "./src/shared/types/hooks/useAccounts";
import type { SocialState } from "./src/shared/types/hooks/useSocial";

function ScreenFor(props: ShellContentProps & { tab: TabKey }) {
  const Screen = screenRegistry[props.tab];
  return <Screen accounts={props.accounts} social={props.social} scope={props.scope} />;
}

function Shell({ navigation, accounts, social }: ShellProps) {
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellContent {...navigation} accounts={accounts} social={social} />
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

function ShellHeader(props: ShellContentProps) {
  const { tab, addOpen, changeTab, scope, changeScope } = props;
  return (
    <>
      <BrandHeader active={tab} onChange={changeTab} scope={scope} onScopeChange={changeScope} />
      <ScreenFor {...props} />
      <TabBar active={addOpen ? "add" : tab} onChange={changeTab} />
    </>
  );
}

function ShellAddSheet({ addOpen, closeAdd, accounts, social }: ShellContentProps) {
  return <AddSheet {...addSheetProps(addOpen, closeAdd, accounts, social)} />;
}

function addSheetProps(
  addOpen: boolean,
  closeAdd: () => void,
  accounts: AccountsState,
  social: SocialState,
) {
  const fields = { ...accountSheetFields(accounts), onPublishVideo: social.publishVideo };
  return { visible: addOpen, onClose: closeAdd, ...fields };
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
  const social = useSocial(accounts.activeAccount);
  return (
    <SafeAreaProvider>
      <Shell navigation={navigation} accounts={accounts} social={social} />
    </SafeAreaProvider>
  );
}
