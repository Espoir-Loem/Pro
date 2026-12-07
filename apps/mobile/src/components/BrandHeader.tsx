import { AppIcon } from "./AppIcon";
import type { SymbolViewProps } from "expo-symbols";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { squircle } from "../squircle";
import { colors, space } from "../theme";
import tw from "../tw";
import type { TabKey } from "../types";
import { Avatar } from "./Avatar";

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

const headerActionsStyle = [
  tw`flex-row items-center gap-3 rounded-[22px] border border-line p-1.5`,
  squircle,
];

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ active, onChange, topInset }: Props & { topInset: number }) {
  return (
    <View style={barStyle(topInset)}>
      <ProfileIcon active={active} onChange={onChange} />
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

function ProfileIcon({ active, onChange }: Props) {
  const on = active === profileItem.key;
  return (
    <Pressable {...profileProps(on, onChange)}>
      <Avatar initials="EM" size={48} />
    </Pressable>
  );
}

function profileProps(active: boolean, onChange: (tab: TabKey) => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: profileItem.label,
    accessibilityState: { selected: active },
    "aria-pressed": active,
    onPress: () => onChange(profileItem.key),
    style: [tw`min-h-[48px] min-w-[48px] items-center justify-center`, squircle],
  };
}

function HeaderActions({ active, onChange }: Props) {
  return (
    <View style={headerActionsStyle}>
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
      <AppIcon name={name} size={20} tintColor={color} />
    </Pressable>
  );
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
