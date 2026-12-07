import { SymbolView } from "expo-symbols";
import type { SymbolViewProps } from "expo-symbols";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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

const profileItem: HeaderTab = {
  key: "profile",
  label: "Profile",
  icon: "person",
  activeIcon: "person.fill",
};

const headerTabs: HeaderTab[] = [
  { key: "search", label: "Search", icon: "magnifyingglass" },
  { key: "notifications", label: "Notifications", icon: "bell", activeIcon: "bell.fill" },
];

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ active, onChange, topInset }: Props & { topInset: number }) {
  return (
    <View style={barStyle(topInset)}>
      <HeaderIcon item={profileItem} active={active} onChange={onChange} />
      <HeaderActions active={active} onChange={onChange} />
    </View>
  );
}

function barStyle(topInset: number) {
  return [
    tw`absolute top-0 right-0 left-0 z-10 flex-row items-center justify-between px-4 pb-2`,
    { paddingTop: topInset + space.md },
  ];
}

function HeaderActions({ active, onChange }: Props) {
  return (
    <View style={tw`flex-row items-center gap-1`}>
      {headerTabs.map((item) => (
        <HeaderIcon key={item.key} item={item} active={active} onChange={onChange} />
      ))}
    </View>
  );
}

function HeaderIcon({ item, active, onChange }: IconProps) {
  const on = active === item.key;
  const color = on ? colors.accentInk : colors.muted;
  const name = on ? (item.activeIcon ?? item.icon) : item.icon;
  return (
    <Pressable {...iconProps(item, on, onChange)}>
      <SymbolView name={name} size={22} tintColor={color} />
    </Pressable>
  );
}

function iconProps(item: HeaderTab, active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: item.label,
    accessibilityState: { selected: active },
    "aria-pressed": active,
    onPress: () => onChange(item.key),
    style: tw`min-h-[44px] min-w-[44px] items-center justify-center rounded-full`,
  };
}
