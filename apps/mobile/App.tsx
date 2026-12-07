import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BrandHeader } from "./src/components/BrandHeader";
import { TabBar } from "./src/components/TabBar";
import { FeedScreen } from "./src/screens/FeedScreen";
import { JobScreen } from "./src/screens/JobScreen";
import { EventScreen } from "./src/screens/EventScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { PublishScreen } from "./src/screens/PublishScreen";
import { initialTab } from "./src/initialTab";
import { colors } from "./src/theme";
import type { TabKey } from "./src/types";

function ScreenFor({ tab }: { tab: TabKey }) {
  if (tab === "job") return <JobScreen />;
  if (tab === "add") return <PublishScreen />;
  if (tab === "event") return <EventScreen />;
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
      <BrandHeader onProfile={() => onChange("profile")} profileActive={tab === "profile"} />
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
