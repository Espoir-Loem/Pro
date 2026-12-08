import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { headerActionsHeight, headerIconSize } from "../utils/headerLayout";
import { feedScopes } from "../utils/feedScope";
import { squircle } from "../utils/squircle";
import { colors, scrim, space } from "../utils/theme";
import type { FeedScope, FeedScopeOption, TabKey } from "../types";
import { AppIcon } from "./AppIcon";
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

const actionsHeightStyle = { height: headerActionsHeight };
const iconSizeStyle = { minHeight: headerIconSize, minWidth: headerIconSize };

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ topInset, ...props }: Props & { topInset: number }) {
  return (
    <View className={barClass} style={{ paddingTop: topInset + space.md }}>
      <HeaderScrim />
      <BarContent {...props} />
    </View>
  );
}

function BarContent({ active, onChange, scope, onScopeChange }: Props) {
  return (
    <>
      <View className="flex-1 flex-row items-center gap-3">
        <HeaderIcon item={searchItem} active={active} onChange={onChange} />
        {active === "feed" ? <FeedScopeTabs scope={scope} onScopeChange={onScopeChange} /> : null}
      </View>
      <HeaderActions active={active} onChange={onChange} />
    </>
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
  return (
    <Pressable {...scopeTabProps(item, scope, onScopeChange)}>
      <Text className={scopeTabClass(item.key === scope)}>{item.label}</Text>
    </Pressable>
  );
}

function scopeTabProps(
  item: FeedScopeOption,
  scope: FeedScope,
  onScopeChange: (scope: FeedScope) => void,
) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { selected: item.key === scope },
    onPress: () => onScopeChange(item.key),
    hitSlop: 6,
  };
}

function scopeTabClass(active: boolean) {
  return active
    ? "text-[13px] font-extrabold text-accent-ink"
    : "text-[13px] font-semibold text-muted";
}

function HeaderScrim() {
  return <LinearGradient {...scrimProps} colors={scrim.light} pointerEvents="none" />;
}

const barClass = "flex-row items-center justify-between border-b border-line px-4 pb-2";

function HeaderActions({ active, onChange }: { active: TabKey; onChange: (tab: TabKey) => void }) {
  return (
    <View {...headerActionsProps()}>
      <HeaderIcon item={chatItem} active={active} onChange={onChange} />
      <ActionSeparator />
      <HeaderIcon item={notificationsItem} active={active} onChange={onChange} />
    </View>
  );
}

function ActionSeparator() {
  return <View className="h-4 w-px bg-line" />;
}

function headerActionsProps() {
  return {
    className: "flex-row items-center gap-1.5 rounded-[22px] border border-line px-1",
    style: [squircle, actionsHeightStyle],
  };
}

function HeaderIcon({ item, active, onChange }: IconProps) {
  const on = active === item.key;
  const color = on ? colors.accentInk : colors.muted;
  const name = on ? (item.activeIcon ?? item.icon) : item.icon;
  return (
    <Pressable hitSlop={8} {...iconProps(item, on, onChange)}>
      <AppIcon name={name} size={20} tintColor={color} />
    </Pressable>
  );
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
