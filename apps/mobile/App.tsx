import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TabBar } from "./src/components/TabBar";
import { FeedScreen } from "./src/screens/FeedScreen";
import { JobScreen } from "./src/screens/JobScreen";
import { MessagesScreen } from "./src/screens/MessagesScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { PublishScreen } from "./src/screens/PublishScreen";
import { initialTab } from "./src/initialTab";
import { colors } from "./src/theme";
import type { TabKey } from "./src/types";

function ScreenFor({ tab }: { tab: TabKey }) {
  if (tab === "job") return <JobScreen />;
  if (tab === "add") return <PublishScreen />;
  if (tab === "chat") return <MessagesScreen />;
  if (tab === "profile") return <ProfileScreen />;
  return <FeedScreen />;
}

function Shell({ tab, onChange }: { tab: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View style={styles.backdrop}>
      <View style={styles.phone}>
        <ScreenFor tab={tab} />
        <TabBar active={tab} onChange={onChange} />
      </View>
    </View>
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
