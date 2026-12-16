import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  searchPillProps,
  feedIconColor,
  headerActionsProps,
  iconProps,
  logoColor,
  scopeTabClass,
} from "../utils/brandHeader";
import { feedScopes } from "../utils/feedScope";
import { headerZIndex } from "../utils/headerLayout";
import { colors, scrim, space } from "../utils/theme";
import type { TabKey } from "../types";
import { AppIcon } from "./AppIcon";
import { Logo } from "./Logo";
import type {
  Props,
  HeaderTab,
  IconProps,
  FeedScopeTabsProps,
  FeedScopeTabProps,
} from "../types/components/BrandHeader";

const searchItem: HeaderTab = { key: "search", label: "Search", icon: "magnifyingglass" };

const chatItem: HeaderTab = {
  key: "chat",
  label: "Chat",
  icon: "message",
  activeIcon: "message.fill",
};
const notificationsItem: HeaderTab = {
  key: "notifications",
  label: "Notifications",
  icon: "bell",
  activeIcon: "bell.fill",
};

const scrimProps = {
  locations: [0, 1] as const,
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  style: { position: "absolute" as const, top: 0, right: 0, bottom: 0, left: 0 },
};

const barClass = "absolute top-0 right-0 left-0 flex-row items-center justify-between px-4 pb-2";

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ topInset, ...props }: Props & { topInset: number }) {
  return (
    <View className={barClass} style={{ paddingTop: topInset + space.md, zIndex: headerZIndex }}>
      <HeaderScrim active={props.active} />
      <BarContent {...props} />
    </View>
  );
}

function BarContent(props: Props) {
  const { active, onChange, scope, onScopeChange } = props;
  return (
    <>
      <View className="flex-1 flex-row items-center gap-3">
        <Logo width={34} color={logoColor(active === "feed")} />
        <SearchEntry active={active} onChange={onChange} />
        {active === "feed" ? <FeedScopeTabs scope={scope} onScopeChange={onScopeChange} /> : null}
      </View>
      <HeaderActions active={active} onChange={onChange} />
    </>
  );
}

function SearchEntry({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  if (active === "feed")
    return <HeaderIcon item={searchItem} active={active} onChange={onChange} />;
  return <SearchPill onPress={() => onChange("search")} />;
}

function SearchPill({ onPress }: { onPress: () => void }) {
  return (
    <Pressable {...searchPillProps(onPress)}>
      <AppIcon name="magnifyingglass" size={19} tintColor={colors.accentInk} />
      <Text className="text-base font-bold text-ink">Search</Text>
    </Pressable>
  );
}

function FeedScopeTabs({ scope, onScopeChange }: FeedScopeTabsProps) {
  return (
    <View className="flex-row items-center gap-3">
      {feedScopes.map((item) => (
        <FeedScopeTab key={item.key} item={item} scope={scope} onScopeChange={onScopeChange} />
      ))}
    </View>
  );
}

function FeedScopeTab({ item, scope, onScopeChange }: FeedScopeTabProps) {
  const selected = item.key === scope;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={6}
      onPress={() => onScopeChange(item.key)}
    >
      <Text className={scopeTabClass(selected)}>{item.label}</Text>
    </Pressable>
  );
}

function HeaderScrim({ active }: { active: TabKey }) {
  const tone = active === "feed" ? scrim.dark : scrim.light;
  return <LinearGradient {...scrimProps} colors={tone} pointerEvents="none" />;
}

function HeaderActions({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View {...headerActionsProps(active === "feed")}>
      <HeaderIcon item={chatItem} active={active} onChange={onChange} />
      <ActionSeparator onFeed={active === "feed"} />
      <HeaderIcon item={notificationsItem} active={active} onChange={onChange} />
    </View>
  );
}

function ActionSeparator({ onFeed }: { onFeed: boolean }) {
  return <View className={`h-4 w-px ${onFeed ? "bg-white/25" : "bg-line"}`} />;
}

function HeaderIcon({ item, active, onChange }: IconProps) {
  const on = active === item.key;
  const color = feedIconColor(on, active === "feed");
  const name = on ? (item.activeIcon ?? item.icon) : item.icon;
  return (
    <Pressable hitSlop={8} {...iconProps(item, on, onChange)}>
      <AppIcon name={name} size={24} tintColor={color} />
    </Pressable>
  );
}
