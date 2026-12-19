import "../global.css";
import { useEffect } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";
import { startMediaCache } from "../src/shared/utils/mediaCacheClient";

export default function RootLayout() {
  useEffect(() => {
    void startMediaCache().catch(() => undefined);
  }, []);
  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <AppStateProvider>
          <RootStack />
        </AppStateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function RootStack() {
  return (
    <View className="flex-1">
      <Stack screenOptions={rootOptions}>
        <Stack.Screen name="(tabs)" options={tabsOptions} />
        <Stack.Screen name="(secondary)" options={secondaryOptions} />
        <Stack.Screen name="create" options={createOptions} />
        <Stack.Screen name="conversation/[id]" options={secondaryOptions} />
      </Stack>
    </View>
  );
}

const rootOptions = {
  headerShown: false,
  animation: "fade" as const,
  animationDuration: 200,
  gestureEnabled: false,
};

const tabsOptions = { animation: "fade" as const, animationDuration: 150, gestureEnabled: false };
const secondaryOptions = {
  animation: "slide_from_right" as const,
  animationDuration: 220,
  gestureEnabled: true,
};

const createOptions = {
  presentation: "fullScreenModal" as const,
  animation: "slide_from_bottom" as const,
  animationDuration: 250,
  gestureEnabled: false,
};
