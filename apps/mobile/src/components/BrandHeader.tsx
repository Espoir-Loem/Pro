import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { squircle } from "../squircle";
import { colors, space } from "../theme";
import tw from "../tw";
import type { TabKey } from "../types";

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

const headerActionsStyle = [
  tw`flex-row items-center gap-3 rounded-[22px] border border-line p-1.5`,
  squircle,
];

const scrimProps = {
  colors: ["rgba(0,0,0,0.1)", "rgba(0,0,0,0)"] as const,
  locations: [0, 1] as const,
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  style: { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 },
};
const feedBarStyle = { backgroundColor: "#111318", borderTopColor: "rgba(255,255,255,0.16)" };
const lightBarStyle = { backgroundColor: colors.surface, borderTopColor: colors.line };
const feedActionsStyle = { borderColor: "rgba(255,255,255,0.22)" };
const onDark = "#FFFFFF";
const onDarkMuted = "rgba(255,255,255,0.78)";

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ active, onChange, topInset }: Props & { topInset: number }) {
  return (
    <View style={barStyle(topInset, active === "feed")}>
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
  if (active !== "feed") return null;
  return <LinearGradient {...scrimProps} />;
}

function barStyle(topInset: number, onFeed: boolean) {
  return [
    tw`absolute top-0 right-0 left-0 z-10 flex-row items-center justify-between border-t-0 px-4 pb-2`,
    onFeed ? feedBarStyle : lightBarStyle,
    { paddingTop: topInset + space.md },
  ];
}

function HeaderActions({ active, onChange }: Props) {
  return (
    <View style={[headerActionsStyle, active === "feed" ? feedActionsStyle : null]}>
      {headerTabs.map((item) => (
        <HeaderIcon key={item.key} item={item} active={active} onChange={onChange} />
      ))}
    </View>
  );
}

function HeaderIcon({ item, active, onChange }: IconProps) {
  const on = active === item.key;
  const color = headerIconColor(on, active === "feed");
  const name = on ? (item.activeIcon ?? item.icon) : item.icon;
  return (
    <Pressable {...iconProps(item, on, onChange)}>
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
    "aria-pressed": active,
    hitSlop: 8,
    onPress: () => onChange(item.key),
    style: [tw`min-h-[44px] min-w-[44px] items-center justify-center`, squircle],
  };
}
