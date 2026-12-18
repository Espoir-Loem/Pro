import { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePressFeedback } from "../hooks/usePressFeedback";
import { barStyle, tabButtonProps, tabIconColor } from "../utils/tabBar";
import type { TabKey } from "../types";
import type {
  Props,
  TabDefinition,
  ItemProps,
  TabContentProps,
  VisualProps,
} from "../types/components/TabBar";
import { logoColor } from "../utils/brandHeader";
import { AppIcon } from "./AppIcon";
import { Logo } from "./Logo";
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
  const activeKey = useSharedValue<TabKey>(active);

  // Sync the shared value when the active prop changes (e.g. from deep links)
  useEffect(() => {
    activeKey.value = active;
  }, [active]);

  return (
    <>
      {tabs.map((tab) => (
        <TabItem
          key={tab.key}
          tab={tab}
          active={tab.key === active}
          onFeed={onFeed}
          onChange={onChange}
          activeKey={activeKey}
        />
      ))}
    </>
  );
}

function TabItem({ tab, active, onFeed, onChange, activeKey }: ItemProps & {
  activeKey: SharedValue<TabKey>;
}) {
  const press = usePressFeedback();
  const itemStyle = useTabItemStyle(activeKey, tab.key);
  return (
    <Pressable {...tabButtonProps(tab, active, onChange)} {...pressHandlers(press)} hitSlop={10}>
      <Animated.View style={[itemStyle, press.style]}>
        <TabContent tab={tab} active={active} onFeed={onFeed} />
      </Animated.View>
    </Pressable>
  );
}

function useTabItemStyle(activeKey: SharedValue<TabKey>, key: TabKey) {
  return useAnimatedStyle(() => {
    const isActive = activeKey.value === key;
    return { transform: [{ scale: isActive ? 1 : 0.92 }], opacity: isActive ? 1 : 0.6 };
  });
}

function pressHandlers(press: ReturnType<typeof usePressFeedback>) {
  return { onPressIn: press.onPressIn, onPressOut: press.onPressOut };
}

function TabContent({ tab, active, onFeed }: TabContentProps) {
  return (
    <View className="items-center justify-center gap-1">
      {tab.action ? (
        <>
          <AddActionIcon active={active} />
          <Logo width={15} color={logoColor(onFeed)} />
        </>
      ) : (
        <TabVisual icon={tab.icon} activeIcon={tab.activeIcon} active={active} onFeed={onFeed} />
      )}
      {tab.showLabel === false ? null : (
        <TabLabel label={tab.label} active={active} onFeed={onFeed} />
      )}
    </View>
  );
}

function TabLabel({ label, active, onFeed }: { label: string; active: boolean; onFeed: boolean }) {
  return (
    <Text
      className="text-[11px] font-semibold text-center"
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
    <View className="h-7 min-w-14 items-center justify-center">
      <AppIcon name={name} size={24} tintColor={color} />
    </View>
  );
}
