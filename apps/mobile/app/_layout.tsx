import "../global.css";
import { View } from "react-native";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppStateProvider } from "../src/shared/components/AppStateProvider";

export default function RootLayout() {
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
  animationDuration: 160,
  gestureEnabled: false,
};

const tabsOptions = { animation: "fade" as const, animationDuration: 120, gestureEnabled: false };
const secondaryOptions = {
  animation: "slide_from_right" as const,
  animationDuration: 180,
  gestureEnabled: true,
};

const createOptions = {
  presentation: "fullScreenModal" as const,
  animation: "slide_from_bottom" as const,
  animationDuration: 220,
  gestureEnabled: false,
};
