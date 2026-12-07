import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Avatar } from "../components/Avatar";
import { FilterRow } from "../components/FilterRow";
import { copy } from "../copy";
import { people, trades } from "../data";
import { inputProps } from "../form";
import { colors, radius, space } from "../theme";
import type { Person } from "../types";

export function SearchScreen() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState(trades[1]);
  return <SearchBody {...{ query, setQuery, trade, setTrade }} />;
}

type BodyProps = {
  query: string;
  setQuery: (value: string) => void;
  trade: string;
  setTrade: (value: string) => void;
};

function SearchBody(props: BodyProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <SearchContent {...props} />
    </ScrollView>
  );
}

function SearchContent(props: BodyProps) {
  return (
    <>
      <Text style={styles.title}>Chercher</Text>
      <SearchField value={props.query} onChange={props.setQuery} />
      <FilterRow items={trades} active={props.trade} onSelect={props.setTrade} />
      <PeopleList />
    </>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const field = {
    ...inputProps,
    value,
    onChangeText: onChange,
    placeholder: copy.searchPlaceholder,
  };
  return <TextInput {...field} />;
}

function PeopleList() {
  return (
    <View style={styles.list}>
      {people.map((person) => (
        <PersonRow key={person.id} person={person} />
      ))}
    </View>
  );
}

function PersonRow({ person }: { person: Person }) {
  return (
    <View style={styles.person}>
      <Avatar initials={person.initials} size={44} tone="warm" />
      <PersonInfo person={person} />
    </View>
  );
}

function PersonInfo({ person }: { person: Person }) {
  const place = `${person.trade}, ${person.city}`;
  return (
    <View style={styles.who}>
      <Text style={styles.name}>{person.name}</Text>
      <Text style={styles.note}>{person.note}</Text>
      <Text style={styles.place}>{place}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
  title: { color: colors.ink, fontSize: 26, fontWeight: "800", marginTop: space.md },
  input: {
    marginTop: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
    color: colors.ink,
    fontSize: 14,
  },
  list: { gap: space.sm, marginTop: space.md },
  person: {
    flexDirection: "row",
    gap: space.md,
    alignItems: "center",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    padding: space.md,
  },
  who: { flex: 1 },
  name: { color: colors.ink, fontSize: 15, fontWeight: "700" },
  note: { color: colors.muted, fontSize: 12, marginTop: 2 },
  place: { color: colors.accentInk, fontSize: 11, fontWeight: "600", marginTop: 4 },
});
