import { CirclePlus, House, MessageCircle, Search, User } from "lucide-react-native";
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

type TabDefinition = {
  key: TabKey;
  label: string;
  icon: LucideIcon;
};

type ItemProps = {
  tab: TabDefinition;
  active: boolean;
  onChange: (tab: TabKey) => void;
};

type VisualProps = {
  icon: LucideIcon;
  active: boolean;
};

const tabs: TabDefinition[] = [
  { key: "feed", label: "Fil", icon: House },
  { key: "search", label: "Chercher", icon: Search },
  { key: "publish", label: "Publier", icon: CirclePlus },
  { key: "messages", label: "Messages", icon: MessageCircle },
  { key: "profile", label: "Profil", icon: User },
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
    tw`flex-row items-stretch border-t border-line bg-surface px-1 pt-1`,
    { minHeight: 56 + bottomInset, paddingBottom: bottomInset + space.xs },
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
    accessibilityLabel: tab.label,
    android_ripple: { color: colors.accentSoft, borderless: false },
    onPress: () => onChange(tab.key),
    style: tw`min-h-[48px] min-w-[48px] flex-1 items-center justify-center px-1 py-0`,
  };
}

function TabContent({ tab, active }: { tab: TabDefinition; active: boolean }) {
  return (
    <>
      <TabVisual icon={tab.icon} active={active} />
      <TabLabel label={tab.label} active={active} />
    </>
  );
}

function TabLabel({ label, active }: { label: string; active: boolean }) {
  const color = active ? tw`text-accent-ink` : tw`text-muted`;
  return <Text style={[tw`mt-[2px] text-[11px] font-semibold`, color]}>{label}</Text>;
}

function TabVisual({ icon: Icon, active }: VisualProps) {
  const frame = active ? tw`bg-accent-soft` : tw`bg-transparent`;
  const color = active ? colors.accentInk : colors.muted;
  const strokeWidth = active ? 2.4 : 1.8;
  return (
    <View style={[tw`h-[28px] min-w-[56px] items-center justify-center rounded-full`, frame]}>
      <Icon color={color} size={24} strokeWidth={strokeWidth} />
    </View>
  );
}
