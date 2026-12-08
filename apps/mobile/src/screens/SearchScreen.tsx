import { useState } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { FilterRow } from "../shared/components/FilterRow";
import { copy } from "../shared/utils/copy";
import { people, trades } from "../shared/data";
import { colors } from "../shared/utils/theme";
import type { Person } from "../shared/types";

export function SearchScreen() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<string>(trades[1] ?? "");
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
    <ScrollView className="flex-1 bg-canvas" contentContainerClassName="px-4 pb-8">
      <SearchContent {...props} />
    </ScrollView>
  );
}

function SearchContent(props: BodyProps) {
  return (
    <>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Chercher</Text>
      <SearchField value={props.query} onChange={props.setQuery} />
      <FilterRow items={trades} active={props.trade} onSelect={props.setTrade} />
      <PeopleList />
    </>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <TextInput {...searchProps(value, onChange)} />;
}

function searchProps(value: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder: copy.searchPlaceholder,
    placeholderTextColor: colors.muted,
    className: "mt-3 rounded-[14px] border border-line bg-surface px-3 py-3 text-[14px] text-ink",
  };
}

function PeopleList() {
  return (
    <View className="mt-3 gap-2">
      {people.map((person) => (
        <PersonRow key={person.id} person={person} />
      ))}
    </View>
  );
}

function PersonRow({ person }: { person: Person }) {
  return (
    <View className="flex-row items-center gap-3 rounded-[14px] border border-line bg-surface p-3">
      <Avatar initials={person.initials} size={44} tone="warm" />
      <PersonInfo person={person} />
    </View>
  );
}

function PersonInfo({ person }: { person: Person }) {
  const place = `${person.trade}, ${person.city}`;
  return (
    <View className="flex-1">
      <Text className="text-[15px] font-bold text-ink">{person.name}</Text>
      <Text className="mt-[2px] text-[12px] text-muted">{person.note}</Text>
      <Text className="mt-1 text-[11px] font-semibold text-accent-ink">{place}</Text>
    </View>
  );
}
