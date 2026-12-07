import { Bell, Search, Smile } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, space } from "../theme";
import tw from "../tw";
import type { TabKey } from "../types";

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

type HeaderTab = {
  key: TabKey;
  label: string;
  icon: LucideIcon;
};

type IconProps = {
  item: HeaderTab;
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

const headerTabs: HeaderTab[] = [
  { key: "search", label: "Search", icon: Search },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "profile", label: "Profile", icon: Smile },
];

export function BrandHeader(props: Props) {
  const insets = useSafeAreaInsets();
  return <Bar {...props} topInset={insets.top} />;
}

function Bar({ active, onChange, topInset }: Props & { topInset: number }) {
  return (
    <View style={barStyle(topInset)}>
      <Text style={tw`text-ink text-[24px] font-extrabold tracking-tight`}>Pro</Text>
      <HeaderActions active={active} onChange={onChange} />
    </View>
  );
}

function barStyle(topInset: number) {
  return [
    tw`flex-row items-center justify-between border-b border-line bg-surface px-4 pb-2`,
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
  const Icon = item.icon;
  const on = active === item.key;
  const color = on ? colors.accentInk : colors.muted;
  return (
    <Pressable {...iconProps(item, on, onChange)}>
      <Icon color={color} size={22} strokeWidth={on ? 2.4 : 1.8} />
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
