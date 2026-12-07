import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Avatar } from "../components/Avatar";
import { copy } from "../copy";
import { profileStats } from "../data";
import { colors, radius, space } from "../theme";
import type { Stat } from "../types";

export function ProfileScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.cover} />
      <Identity />
      <StatsRow />
      <AboutCard />
    </ScrollView>
  );
}

function Identity() {
  return (
    <View style={styles.identity}>
      <Avatar initials="EM" size={64} tone="warm" />
      <Text style={styles.name}>Espoir Loemba</Text>
      <Text style={styles.role}>Chef de projet, Brazzaville</Text>
    </View>
  );
}

function StatsRow() {
  return (
    <View style={styles.stats}>
      {profileStats.map((stat) => (
        <StatCell key={stat.label} stat={stat} />
      ))}
    </View>
  );
}

function StatCell({ stat }: { stat: Stat }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{stat.value}</Text>
      <Text style={styles.statLabel}>{stat.label}</Text>
    </View>
  );
}

function AboutCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>À propos</Text>
      <Text style={styles.cardText}>{copy.profileBio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: space.xxl },
  cover: { height: 92, backgroundColor: colors.accentInk },
  identity: { alignItems: "center", marginTop: -32, gap: 4 },
  name: { color: colors.ink, fontSize: 20, fontWeight: "800", marginTop: space.sm },
  role: { color: colors.muted, fontSize: 13 },
  stats: {
    flexDirection: "row",
    marginTop: space.lg,
    marginHorizontal: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingVertical: space.md,
  },
  stat: { flex: 1, alignItems: "center", gap: 2 },
  statValue: { color: colors.ink, fontSize: 17, fontWeight: "800" },
  statLabel: { color: colors.muted, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.6 },
  card: {
    marginTop: space.lg,
    marginHorizontal: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: space.md,
    gap: 6,
  },
  cardTitle: { color: colors.ink, fontSize: 14, fontWeight: "800" },
  cardText: { color: colors.muted, fontSize: 13, lineHeight: 19 },
});
