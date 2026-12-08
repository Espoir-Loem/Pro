import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { barStyle, tabButtonProps, tabIconColor } from "../utils/tabBar";
import type {
  Props,
  TabDefinition,
  ItemProps,
  TabContentProps,
  VisualProps,
} from "../types/components/TabBar";
import { AppIcon } from "./AppIcon";
import { AddActionIcon } from "./ProvidedIcons";

const tabs: TabDefinition[] = [
  { key: "feed", label: "Feed", icon: "house", activeIcon: "house.fill" },
  { key: "event", label: "Event", icon: "calendar", activeIcon: "calendar" },
  {
    key: "add",
    label: "Add",
    icon: "plus.circle",
    activeIcon: "plus.circle.fill",
    action: true,
    showLabel: false,
  },
  { key: "job", label: "Job", icon: "briefcase", activeIcon: "briefcase.fill" },
  { key: "profile", label: "Profile", icon: "person", activeIcon: "person.fill" },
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

function TabItems({ active, onChange }: Props) {
  const onFeed = active === "feed";
  return (
    <>
      {tabs.map((tab) => (
        <TabItem
          key={tab.key}
          tab={tab}
          active={tab.key === active}
          onFeed={onFeed}
          onChange={onChange}
        />
      ))}
    </>
  );
}

function TabItem({ tab, active, onFeed, onChange }: ItemProps) {
  return (
    <Pressable {...tabButtonProps(tab, active, onChange)}>
      <TabContent tab={tab} active={active} onFeed={onFeed} />
    </Pressable>
  );
}

function TabContent({ tab, active, onFeed }: TabContentProps) {
  return (
    <>
      {tab.action ? (
        <AddActionIcon active={active} />
      ) : (
        <TabVisual icon={tab.icon} activeIcon={tab.activeIcon} active={active} onFeed={onFeed} />
      )}
      {tab.showLabel === false ? null : (
        <TabLabel label={tab.label} active={active} onFeed={onFeed} />
      )}
    </>
  );
}

function TabLabel({ label, active, onFeed }: { label: string; active: boolean; onFeed: boolean }) {
  return (
    <Text
      className="mt-[1px] text-[11px] font-semibold"
      style={{ color: tabIconColor(active, onFeed) }}
    >
      {label}
    </Text>
  );
}

function TabVisual({ icon, activeIcon, active, onFeed }: VisualProps) {
  const color = tabIconColor(active, onFeed);
  const name = active ? (activeIcon ?? icon) : icon;
  return (
    <View className="h-[28px] min-w-[56px] items-center justify-center">
      <AppIcon name={name} size={24} tintColor={color} />
    </View>
  );
}
