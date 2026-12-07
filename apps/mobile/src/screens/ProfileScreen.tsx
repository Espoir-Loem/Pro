import { ScrollView, Text, View } from "react-native";
import { Avatar } from "../components/Avatar";
import { copy } from "../copy";
import { profileStats } from "../data";
import type { Stat } from "../types";

export function ProfileScreen() {
  return (
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="pb-8">
      <View className="h-[92px] bg-accent-ink" />
      <Identity />
      <StatsRow />
      <AboutCard />
    </ScrollView>
  );
}

function Identity() {
  return (
    <View className="-mt-8 items-center gap-1">
      <Avatar initials="EM" size={64} tone="warm" />
      <Text className="mt-2 text-[20px] font-extrabold text-ink">Espoir Loemba</Text>
      <Text className="text-[13px] text-muted">Chef de projet, Brazzaville</Text>
    </View>
  );
}

function StatsRow() {
  return (
    <View className="mx-4 mt-4 flex-row rounded-[14px] border border-line bg-surface py-3">
      {profileStats.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </View>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  return (
    <View className="flex-1 items-center gap-[2px]">
      <Text className="text-[17px] font-extrabold text-ink">{stat.value}</Text>
      <Text className="text-[11px] tracking-[0.6px] text-muted uppercase">{stat.label}</Text>
    </View>
  );
}

function AboutCard() {
  return (
    <View className="mx-4 mt-4 gap-[6px] rounded-[14px] border border-line bg-surface p-3">
      <Text className="text-[14px] font-extrabold text-ink">À propos</Text>
      <Text className="text-[13px] leading-[19px] text-muted">{copy.profileBio}</Text>
    </View>
  );
}
