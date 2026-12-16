import { headerActionsHeight, headerIconSize } from "./headerLayout";
import { squircle } from "./squircle";
import type { TabKey } from "../types";
import type { HeaderTab } from "../types/components/BrandHeader";

const feedActionsStyle = { borderColor: "rgba(255,255,255,0.22)" };
const onDark = "#FFFFFF";
const onDarkMuted = "rgba(255,255,255,0.78)";

export const actionsHeightStyle = { height: headerActionsHeight };
export const iconSizeStyle = { minHeight: headerIconSize, minWidth: headerIconSize };

export function headerActionsProps(onFeed: boolean) {
  return {
    className: "flex-row items-center gap-1.5 rounded-[22px] border border-line px-1",
    style: [squircle, actionsHeightStyle, onFeed ? feedActionsStyle : null],
  };
}

export function searchPillProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Rechercher",
    onPress,
    className: "flex-row items-center gap-1 rounded-[22px] border border-line px-3",
    style: actionsHeightStyle,
  };
}

export function backPillProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Retour",
    onPress,
    className: "flex-row items-center gap-1 rounded-[22px] border border-line px-3",
    style: actionsHeightStyle,
  };
}

export function iconProps(item: HeaderTab, active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: item.label,
    accessibilityState: { selected: active },
    onPress: () => onChange(item.key),
    className: "items-center justify-center",
    style: [squircle, iconSizeStyle],
  };
}

export function scopeTabClass(active: boolean) {
  return active ? "text-base font-extrabold text-white" : "text-base font-semibold text-white/60";
}

/** Brand mark color: light gray blue on the dark feed, dark ink on light screens. */
export function logoColor(onFeed: boolean) {
  return onFeed ? "#B4BED1" : "#171A1F";
}

export function feedIconColor(on: boolean, onFeed: boolean) {
  if (onFeed) return on ? onDark : onDarkMuted;
  return on ? "#0A4337" : "#5F646D";
}
