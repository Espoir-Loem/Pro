import type { Animated } from "react-native";
import { squircle } from "./squircle";
import { colors } from "./theme";
import type { TabKey } from "../types";
import type { TabDefinition } from "../types/components/TabBar";

const onDark = "#FFFFFF";
const onDarkMuted = "rgba(255,255,255,0.78)";
const feedBarStyle = { backgroundColor: "#111318", borderTopColor: "rgba(255,255,255,0.16)" };
const lightBarStyle = { backgroundColor: colors.surface, borderTopColor: colors.line };
const barClass = "flex-row items-stretch border-t px-1 pt-1.5";
const buttonClass = "min-h-[41px] min-w-[48px] flex-1 items-center justify-center px-1 py-0";

export function barStyle(bottomInset: number, onFeed: boolean) {
  return { className: barClass, style: barInlineStyle(bottomInset, onFeed) };
}

function barInlineStyle(bottomInset: number, onFeed: boolean) {
  return {
    minHeight: 48 + bottomInset,
    paddingBottom: bottomInset,
    borderTopWidth: 1,
    ...(onFeed ? feedBarStyle : lightBarStyle),
  };
}

export function tabButtonProps(
  tab: TabDefinition,
  active: boolean,
  onChange: (tab: TabKey) => void,
) {
  const base = { onPress: () => onChange(tab.key), className: buttonClass, style: squircle };
  if (tab.action) return { ...base, ...actionProps() };
  return { ...base, ...tabProps(tab, active) };
}

function actionProps() {
  return { accessibilityRole: "button" as const, accessibilityLabel: "Ajouter" };
}

function tabProps(tab: TabDefinition, active: boolean) {
  return {
    accessibilityRole: "tab" as const,
    accessibilityState: { selected: active },
    accessibilityLabel: tab.label,
  };
}

export function tabIconColor(active: boolean, onFeed: boolean) {
  if (onFeed) return active ? onDark : onDarkMuted;
  return active ? colors.accentInk : colors.muted;
}

export function fullBarHeight(bottomInset: number): number {
  return 54 + bottomInset;
}

export function tabBarStyle(progress: Animated.Value, height: number) {
  return {
    opacity: progress,
    height: progress.interpolate({ inputRange: [0, 1], outputRange: [0, height] }),
    overflow: "hidden" as const,
  };
}
