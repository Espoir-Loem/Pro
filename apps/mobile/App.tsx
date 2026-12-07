import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BrandHeader } from "./src/components/BrandHeader";
import { TabBar } from "./src/components/TabBar";
import { FeedScreen } from "./src/screens/FeedScreen";
import { JobScreen } from "./src/screens/JobScreen";
import { EventScreen } from "./src/screens/EventScreen";
import { MessagesScreen } from "./src/screens/MessagesScreen";
import { NotificationScreen } from "./src/screens/NotificationScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { PublishScreen } from "./src/screens/PublishScreen";
import { SearchScreen } from "./src/screens/SearchScreen";
import { initialTab } from "./src/initialTab";
import { colors } from "./src/theme";
import type { TabKey } from "./src/types";

function ScreenFor({ tab }: { tab: TabKey }) {
  if (tab === "job") return <JobScreen />;
  if (tab === "add") return <PublishScreen />;
  if (tab === "chat") return <MessagesScreen />;
  if (tab === "event") return <EventScreen />;
  if (tab === "search") return <SearchScreen />;
  if (tab === "notifications") return <NotificationScreen />;
  if (tab === "profile") return <ProfileScreen />;
  return <FeedScreen />;
}

function Shell(props: { tab: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View style={styles.backdrop}>
      <View style={styles.phone}>
        <ShellContent {...props} />
      </View>
    </View>
  );
}

function ShellContent({ tab, onChange }: { tab: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <>
      <BrandHeader active={tab} onChange={onChange} />
      <ScreenFor tab={tab} />
      <TabBar active={tab} onChange={onChange} />
    </>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabKey>(initialTab);
  return (
    <SafeAreaProvider>
      <Shell tab={tab} onChange={setTab} />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: "center", backgroundColor: colors.backdrop },
  phone: { flex: 1, width: "100%", maxWidth: 430, backgroundColor: colors.canvas },
});
