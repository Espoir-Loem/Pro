import { Pressable, Text, View } from "react-native";
import tw from "../tw";
import type { TabKey } from "../types";

type Props = {
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

type ItemProps = {
  tab: { key: TabKey; label: string };
  active: TabKey;
  onChange: (tab: TabKey) => void;
};

const tabs: { key: TabKey; label: string }[] = [
  { key: "feed", label: "Fil" },
  { key: "search", label: "Chercher" },
  { key: "publish", label: "Publier" },
  { key: "messages", label: "Messages" },
  { key: "profile", label: "Profil" },
];

export function TabBar({ active, onChange }: Props) {
  return (
    <View style={tw`flex-row border-t border-line bg-surface pt-2 pb-3 px-1`}>
      <TabItems active={active} onChange={onChange} />
    </View>
  );
}

function TabItems({ active, onChange }: Props) {
  return (
    <>
      {tabs.map((tab) => (
        <TabItem key={tab.key} tab={tab} active={active} onChange={onChange} />
      ))}
    </>
  );
}

function TabItem({ tab, active, onChange }: ItemProps) {
  const mark = tab.key === active ? "bg-accent" : "bg-transparent";
  const label = tab.key === active ? "text-accent-ink" : "text-muted";
  return (
    <Pressable onPress={() => onChange(tab.key)} style={tw`flex-1 items-center gap-[5px]`}>
      <View style={tw`h-[3px] w-4 rounded-full ${mark}`} />
      <Text style={tw`text-[11px] font-semibold ${label}`}>{tab.label}</Text>
    </Pressable>
  );
}
