import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { copy } from "../copy";
import { colors, radius, space } from "../theme";

export function PublishScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Publier</Text>
      <PublishForm />
    </ScrollView>
  );
}

function PublishForm() {
  return (
    <>
      <DropZone />
      <CaptionField />
      <SubtitleNote />
      <PublishButton />
    </>
  );
}

function DropZone() {
  return (
    <View style={styles.drop}>
      <Text style={styles.dropTitle}>Choisir une vidéo</Text>
      <Text style={styles.dropNote}>60 secondes et 200 Mo au plus</Text>
    </View>
  );
}

function CaptionField() {
  return (
    <TextInput
      placeholder={copy.publishCaption}
      placeholderTextColor={colors.muted}
      multiline
      style={styles.caption}
    />
  );
}

function SubtitleNote() {
  return (
    <View style={styles.note}>
      <Text style={styles.noteTitle}>Sous-titres</Text>
      <Text style={styles.noteText}>{copy.subtitles}</Text>
    </View>
  );
}

function PublishButton() {
  return (
    <Pressable style={styles.button}>
      <Text style={styles.buttonText}>Envoyer pour vérification</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxl, gap: space.md },
  title: { color: colors.ink, fontSize: 26, fontWeight: "800", marginTop: space.md },
  drop: {
    height: 170,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  dropTitle: { color: colors.accentInk, fontSize: 16, fontWeight: "700" },
  dropNote: { color: colors.accentInk, fontSize: 12 },
  caption: {
    minHeight: 88,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: space.md,
    color: colors.ink,
    fontSize: 14,
    textAlignVertical: "top",
  },
  note: {
    backgroundColor: colors.warmSoft,
    borderRadius: radius.md,
    padding: space.md,
    gap: 4,
  },
  noteTitle: {
    color: colors.warm,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  noteText: { color: colors.ink, fontSize: 13, lineHeight: 19 },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: space.lg,
    alignItems: "center",
  },
  buttonText: { color: colors.surface, fontSize: 14, fontWeight: "700" },
});
