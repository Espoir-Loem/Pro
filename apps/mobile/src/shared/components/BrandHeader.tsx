import type { SymbolViewProps } from "expo-symbols";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { headerActionsHeight, headerIconSize } from "../utils/headerLayout";
import { squircle } from "../utils/squircle";
import { colors, scrim, space } from "../utils/theme";
import type { TabKey } from "../types";
import { AppIcon } from "./AppIcon";

type SymbolName = SymbolViewProps["name"];

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

type HeaderTab = {
  key: TabKey;
  label: string;
  icon: SymbolName;
  activeIcon?: SymbolName;
};

type IconProps = {
  item: HeaderTab;
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

const searchItem: HeaderTab = { key: "search", label: "Search", icon: "magnifyingglass" };

const headerTabs: HeaderTab[] = [
  { key: "chat", label: "Chat", icon: "message", activeIcon: "message.fill" },
  { key: "notifications", label: "Notifications", icon: "bell", activeIcon: "bell.fill" },
];

const scrimProps = {
  locations: [0, 1] as const,
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  style: { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 },
};

const actionsHeightStyle = { height: headerActionsHeight };
const iconSizeStyle = { minHeight: headerIconSize, minWidth: headerIconSize };
const feedActionsStyle = { borderColor: "rgba(255,255,255,0.22)" };
const onDark = "#FFFFFF";
const onDarkMuted = "rgba(255,255,255,0.78)";

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ active, onChange, topInset }: Props & { topInset: number }) {
  return (
    <View className={barClass} style={{ paddingTop: topInset + space.md }}>
      <HeaderScrim active={active} />
      <BarContent active={active} onChange={onChange} />
    </View>
  );
}

function BarContent({ active, onChange }: Props) {
  return (
    <>
      <HeaderIcon item={searchItem} active={active} onChange={onChange} />
      <HeaderActions active={active} onChange={onChange} />
    </>
  );
}

function HeaderScrim({ active }: { active: TabKey }) {
  const tone = active === "feed" ? scrim.dark : scrim.light;
  return <LinearGradient {...scrimProps} colors={tone} />;
}

const barClass =
  "absolute top-0 right-0 left-0 z-10 flex-row items-center justify-between px-4 pb-2";

function HeaderActions({ active, onChange }: Props) {
  return (
    <View {...headerActionsProps(active)}>
      {headerTabs.map((item) => (
        <HeaderIcon key={item.key} item={item} active={active} onChange={onChange} />
      ))}
    </View>
  );
}

function headerActionsProps(active: TabKey) {
  return {
    className: "flex-row items-center gap-3 rounded-[22px] border border-line px-1.5",
    style: [squircle, actionsHeightStyle, active === "feed" ? feedActionsStyle : null],
  };
}

function HeaderIcon({ item, active, onChange }: IconProps) {
  const on = active === item.key;
  const color = headerIconColor(on, active === "feed");
  const name = on ? (item.activeIcon ?? item.icon) : item.icon;
  return (
    <Pressable hitSlop={8} {...iconProps(item, on, onChange)}>
      <AppIcon name={name} size={20} tintColor={color} />
    </Pressable>
  );
}

function headerIconColor(on: boolean, onFeed: boolean) {
  if (onFeed) return on ? onDark : onDarkMuted;
  return on ? colors.accentInk : colors.muted;
}

function iconProps(item: HeaderTab, active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: item.label,
    accessibilityState: { selected: active },
    onPress: () => onChange(item.key),
    className: "items-center justify-center",
    style: [squircle, iconSizeStyle],
  };
}
