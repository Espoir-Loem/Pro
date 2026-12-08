import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { squircle } from "../utils/squircle";
import { colors } from "../utils/theme";
import type { TabKey } from "../types";

type SymbolName = SymbolViewProps["name"];

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

type TabDefinition = {
  key: TabKey;
  label: string;
  icon: SymbolName;
  activeIcon?: SymbolName | undefined;
};

type ItemProps = {
  tab: TabDefinition;
  active: boolean;
  onFeed: boolean;
  onChange: (tab: TabKey) => void;
};

type TabContentProps = {
  tab: TabDefinition;
  active: boolean;
  onFeed: boolean;
};

type VisualProps = {
  icon: SymbolName;
  activeIcon?: SymbolName | undefined;
  active: boolean;
  onFeed: boolean;
};

const tabs: TabDefinition[] = [
  { key: "feed", label: "Feed", icon: "house", activeIcon: "house.fill" },
  { key: "job", label: "Job", icon: "briefcase", activeIcon: "briefcase.fill" },
  { key: "add", label: "Add", icon: "plus.circle", activeIcon: "plus.circle.fill" },
  { key: "profile", label: "Profile", icon: "person", activeIcon: "person.fill" },
  { key: "event", label: "Event", icon: "calendar", activeIcon: "calendar" },
];

export function TabBar(props: Props) {
  const insets = useSafeAreaInsets();
  return <TabBarShell {...props} bottomInset={insets.bottom} />;
}

function TabBarShell({ active, onChange, bottomInset }: Props & { bottomInset: number }) {
  return (
    <View accessibilityRole="tablist" {...barStyle(bottomInset, active === "feed")}>
      <TabItems active={active} onChange={onChange} />
    </View>
  );
}

function barStyle(bottomInset: number, onFeed: boolean) {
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

function TabItems({ active, onChange }: Props) {
  const onFeed = active === "feed";
  return <>{tabs.map((tab) => renderTab(tab, active, onFeed, onChange))}</>;
}

function renderTab(
  tab: TabDefinition,
  active: TabKey,
  onFeed: boolean,
  onChange: (tab: TabKey) => void,
) {
  return <TabItem key={tab.key} {...renderTabProps(tab, active, onFeed, onChange)} />;
}

function renderTabProps(
  tab: TabDefinition,
  active: TabKey,
  onFeed: boolean,
  onChange: (tab: TabKey) => void,
) {
  return { tab, active: tab.key === active, onFeed, onChange };
}

function TabItem({ tab, active, onFeed, onChange }: ItemProps) {
  return (
    <Pressable {...buttonProps(tab, active, onChange)}>
      <TabContent tab={tab} active={active} onFeed={onFeed} />
    </Pressable>
  );
}

function buttonProps(tab: TabDefinition, active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "tab" as const,
    accessibilityState: { selected: active },
    accessibilityLabel: tab.label,
    onPress: () => onChange(tab.key),
    className: "min-h-[41px] min-w-[48px] flex-1 items-center justify-center px-1 py-0",
    style: squircle,
  };
}

function TabContent({ tab, active, onFeed }: TabContentProps) {
  return (
    <>
      <TabVisual icon={tab.icon} activeIcon={tab.activeIcon} active={active} onFeed={onFeed} />
      <TabLabel label={tab.label} active={active} onFeed={onFeed} />
    </>
  );
}

function TabLabel({ label, active, onFeed }: { label: string; active: boolean; onFeed: boolean }) {
  return (
    <Text
      className="mt-[1px] text-[11px] font-semibold"
      style={{ color: tabLabelColor(active, onFeed) }}
    >
      {label}
    </Text>
  );
}

function TabVisual({ icon, activeIcon, active, onFeed }: VisualProps) {
  const color = active ? (onFeed ? onDark : colors.accentInk) : onFeed ? onDarkMuted : colors.muted;
  const name = active ? (activeIcon ?? icon) : icon;
  return (
    <View className="h-[28px] min-w-[56px] items-center justify-center">
      <AppIcon name={name} size={24} tintColor={color} />
    </View>
  );
}

function tabLabelColor(active: boolean, onFeed: boolean) {
  if (onFeed) return active ? onDark : onDarkMuted;
  return active ? colors.accentInk : colors.muted;
}

const barClass = "flex-row items-stretch border-t px-1 pt-1.5";
const feedBarStyle = { backgroundColor: "#111318", borderTopColor: "rgba(255,255,255,0.16)" };
const lightBarStyle = { backgroundColor: colors.surface, borderTopColor: colors.line };
const onDark = "#FFFFFF";
const onDarkMuted = "rgba(255,255,255,0.78)";
