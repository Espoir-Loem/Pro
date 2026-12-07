import { ScrollView, StyleSheet, Text } from "react-native";
import { colors, space } from "../theme";

export function EventScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Event</Text>
      <Text style={styles.empty}>Aucun événement affiché pour le moment.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
  title: { color: colors.ink, fontSize: 26, fontWeight: "800", marginTop: space.md },
  empty: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: space.lg },
});
