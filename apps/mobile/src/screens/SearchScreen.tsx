import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { Avatar } from "../shared/components/Avatar";
import { FilterRow } from "../shared/components/FilterRow";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { copy } from "../shared/utils/copy";
import { people, trades } from "../shared/data";
import { allTrades, filterPeople } from "../shared/utils/searchFilter";
import { colors } from "../shared/utils/theme";
import type { Person } from "../shared/types";

const filterOptions = [allTrades, ...trades];

export function SearchScreen() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<string>(allTrades);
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
    <ScreenScroll>
      <SearchContent {...props} />
    </ScreenScroll>
  );
}

function SearchContent(props: BodyProps) {
  return (
    <>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Chercher</Text>
      <SearchField value={props.query} onChange={props.setQuery} />
      <FilterRow items={filterOptions} active={props.trade} onSelect={props.setTrade} />
      <PeopleList people={filterPeople(people, props.query, props.trade)} />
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

function PeopleList({ people: items }: { people: Person[] }) {
  if (items.length === 0) return <EmptyPeople />;
  return (
    <View className="mt-3 gap-2">
      {items.map((person) => (
        <PersonRow key={person.id} person={person} />
      ))}
    </View>
  );
}

function EmptyPeople() {
  return (
    <Text className="mt-4 text-[13px] text-muted">
      Aucun profil ne correspond à cette recherche.
    </Text>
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
