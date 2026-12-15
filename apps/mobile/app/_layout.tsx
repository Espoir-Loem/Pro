import "../global.css";
import { View } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AddSheet } from "../src/shared/components/AddSheet";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";
import { useApp } from "../src/shared/hooks/useApp";
import { addSheetProps } from "../src/shared/utils/addSheet";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <RootStack />
      </AppStateProvider>
    </SafeAreaProvider>
  );
}

function RootStack() {
  const { accounts, social, events, addOpen, closeAdd } = useApp();
  return (
    <View className="flex-1">
      <Stack screenOptions={rootOptions}>
        <Stack.Screen name="(tabs)" options={tabsOptions} />
        <Stack.Screen name="(secondary)" options={secondaryOptions} />
      </Stack>
      <AddSheet visible={addOpen} onClose={closeAdd} {...addSheetProps(accounts, social, events)} />
    </View>
  );
}

const rootOptions = {
  headerShown: false,
  animation: "fade" as const,
  animationDuration: 160,
  gestureEnabled: false,
};

const tabsOptions = { animation: "fade" as const, animationDuration: 120, gestureEnabled: false };
const secondaryOptions = {
  animation: "slide_from_right" as const,
  animationDuration: 180,
  gestureEnabled: true,
};
