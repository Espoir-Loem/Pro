import { TurboModuleRegistry } from "react-native";

/** Whether the native Nitro module of vision-camera is in this runtime: yes in a dev build, no in Expo Go. */
export function visionCameraInstalled(): boolean {
  return TurboModuleRegistry.get("NitroModules") != null;
}
