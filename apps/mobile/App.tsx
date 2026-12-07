import "./global.css";
import { useState } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "./src/components/AddSheet";
import { BrandHeader } from "./src/components/BrandHeader";
import { TabBar } from "./src/components/TabBar";
import { FeedScreen } from "./src/screens/FeedScreen";
import { JobScreen } from "./src/screens/JobScreen";
import { EventScreen } from "./src/screens/EventScreen";
import { MessagesScreen } from "./src/screens/MessagesScreen";
import { NotificationScreen } from "./src/screens/NotificationScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { SearchScreen } from "./src/screens/SearchScreen";
import { initialTab } from "./src/initialTab";
import type { TabKey } from "./src/types";

function ScreenFor({ tab }: { tab: TabKey }) {
  if (tab === "job") return <JobScreen />;
  if (tab === "add") return <FeedScreen />;
  if (tab === "chat") return <MessagesScreen />;
  if (tab === "event") return <EventScreen />;
  if (tab === "search") return <SearchScreen />;
  if (tab === "notifications") return <NotificationScreen />;
  if (tab === "profile") return <ProfileScreen />;
  return <FeedScreen />;
}

function Shell(props: { tab: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View className="flex-1 items-center bg-backdrop">
      <View className="flex-1 w-full max-w-[430px] bg-canvas">
        <ShellContent {...props} />
      </View>
    </View>
  );
}

function ShellContent({ tab, onChange }: { tab: TabKey; onChange: (tab: TabKey) => void }) {
  const [addOpen, setAddOpen] = useState(tab === "add");
  return (
    <ShellContentView tab={tab} addOpen={addOpen} onChange={onChange} setAddOpen={setAddOpen} />
  );
}

function ShellContentView(props: ShellContentViewProps) {
  return <ShellContentBody {...shellContentBodyProps(props)} />;
}

function shellContentBodyProps(props: ShellContentViewProps): ShellContentBodyProps {
  return { ...shellContentActions(props), addOpen: props.addOpen, tab: props.tab };
}

function shellContentActions({ tab, onChange, setAddOpen }: ShellContentViewProps) {
  return {
    changeTab: (nextTab: TabKey) => changeShellTab(nextTab, onChange, setAddOpen),
    closeAddSheet: () => closeAdd(setAddOpen, tab, onChange),
  };
}

function ShellContentBody({ tab, addOpen, changeTab, closeAddSheet }: ShellContentBodyProps) {
  return (
    <>
      <BrandHeader active={tab} onChange={changeTab} />
      <ScreenFor tab={tab} />
      <TabBar active={addOpen || tab === "add" ? "add" : tab} onChange={changeTab} />
      <AddSheet visible={addOpen || tab === "add"} onClose={closeAddSheet} />
    </>
  );
}

type ShellContentViewProps = {
  tab: TabKey;
  addOpen: boolean;
  onChange: (tab: TabKey) => void;
  setAddOpen: (value: boolean) => void;
};

type ShellContentBodyProps = {
  tab: TabKey;
  addOpen: boolean;
  changeTab: (tab: TabKey) => void;
  closeAddSheet: () => void;
};

function changeShellTab(
  nextTab: TabKey,
  onChange: (tab: TabKey) => void,
  setAddOpen: (value: boolean) => void,
) {
  if (nextTab === "add") return setAddOpen(true);
  return closeAndChangeTab(nextTab, onChange, setAddOpen);
}

function closeAndChangeTab(
  nextTab: TabKey,
  onChange: (tab: TabKey) => void,
  setAddOpen: (value: boolean) => void,
) {
  setAddOpen(false);
  onChange(nextTab);
}

function closeAdd(
  setAddOpen: (value: boolean) => void,
  tab: TabKey,
  onChange: (tab: TabKey) => void,
) {
  setAddOpen(false);
  if (tab === "add") onChange("feed");
}

export default function App() {
  const [tab, setTab] = useState<TabKey>(initialTab);
  return (
    <SafeAreaProvider>
      <Shell tab={tab} onChange={setTab} />
    </SafeAreaProvider>
  );
}
