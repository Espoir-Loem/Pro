import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { squircle } from "../squircle";
import { colors } from "../theme";
import tw from "../tw";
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
  activeIcon?: SymbolName;
};

type ItemProps = {
  tab: TabDefinition;
  active: boolean;
  onChange: (tab: TabKey) => void;
};

type VisualProps = {
  icon: SymbolName;
  activeIcon?: SymbolName;
  active: boolean;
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
    <View accessibilityRole="tablist" style={barStyle(bottomInset)}>
      <TabItems active={active} onChange={onChange} />
    </View>
  );
}

function barStyle(bottomInset: number) {
  return [
    tw`flex-row items-stretch border-t border-line bg-surface px-1 pt-1.5`,
    { minHeight: 48 + bottomInset, paddingBottom: bottomInset },
  ];
}

function TabItems({ active, onChange }: Props) {
  return (
    <>
      {tabs.map((tab) => (
        <TabItem key={tab.key} tab={tab} active={tab.key === active} onChange={onChange} />
      ))}
    </>
  );
}

function TabItem({ tab, active, onChange }: ItemProps) {
  return (
    <Pressable {...buttonProps(tab, active, onChange)}>
      <TabContent tab={tab} active={active} />
    </Pressable>
  );
}

function buttonProps(tab: TabDefinition, active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "tab" as const,
    accessibilityState: { selected: active },
    "aria-selected": active,
    accessibilityLabel: tab.label,
    onPress: () => onChange(tab.key),
    style: [tw`min-h-[41px] min-w-[48px] flex-1 items-center justify-center px-1 py-0`, squircle],
  };
}

function TabContent({ tab, active }: { tab: TabDefinition; active: boolean }) {
  return (
    <>
      <TabVisual icon={tab.icon} activeIcon={tab.activeIcon} active={active} />
      <TabLabel label={tab.label} active={active} />
    </>
  );
}

function TabLabel({ label, active }: { label: string; active: boolean }) {
  const color = active ? tw`text-accent-ink` : tw`text-muted`;
  return <Text style={[tw`mt-[1px] text-[11px] font-semibold`, color]}>{label}</Text>;
}

function TabVisual({ icon, activeIcon, active }: VisualProps) {
  const color = active ? colors.accentInk : colors.muted;
  const name = active ? (activeIcon ?? icon) : icon;
  return (
    <View style={tw`h-[28px] min-w-[56px] items-center justify-center`}>
      <AppIcon name={name} size={24} tintColor={color} />
    </View>
  );
}
