import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { Avatar } from "../shared/components/Avatar";
import { BottomSheet } from "../shared/components/BottomSheet";
import { FilterRow } from "../shared/components/FilterRow";
import { ScreenScroll } from "../shared/components/ScreenScroll";
import { SheetHeader } from "../shared/components/SheetHeader";
import { people, trades } from "../shared/data";
import { allTrades, filterPeople } from "../shared/utils/searchFilter";
import { personPath } from "../shared/utils/personProfile";
import {
  filtersSheetProps,
  personRowProps,
  searchFabProps,
  searchInputProps,
} from "../shared/utils/searchScreen";
import type { Person } from "../shared/types";
import type { FiltersSheetProps, SearchViewProps } from "../shared/types/screens/SearchScreen";
import { AppIcon } from "../shared/components/AppIcon";

const filterOptions = [allTrades, ...trades];

export function SearchScreen() {
  const [query, setQuery] = useState("");
  const [trade, setTrade] = useState<string>(allTrades);
  const [filtersOpen, setFiltersOpen] = useState(false);
  return <SearchView {...{ query, trade, filtersOpen, setQuery, setTrade, setFiltersOpen }} />;
}

function SearchView(props: SearchViewProps) {
  return (
    <View className="flex-1 bg-canvas">
      <SearchBody query={props.query} trade={props.trade} />
      <SearchFab onPress={() => props.setFiltersOpen(true)} />
      <FiltersSheet {...filtersSheetProps(props)} />
    </View>
  );
}

function SearchBody({ query, trade }: { query: string; trade: string }) {
  return (
    <ScreenScroll>
      <Text className="mt-3 text-[26px] font-extrabold text-ink">Chercher</Text>
      <PeopleList people={filterPeople(people, query, trade)} />
    </ScreenScroll>
  );
}

function SearchFab({ onPress }: { onPress: () => void }) {
  return (
    <Pressable {...searchFabProps(onPress)}>
      <AppIcon name="slider.horizontal.3" size={24} tintColor="#FFFFFF" />
    </Pressable>
  );
}

function FiltersSheet({ visible, query, trade, onQuery, onTrade, onClose }: FiltersSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <SheetHeader onClose={onClose} />
      <Text className="text-[17px] font-extrabold text-ink">Rechercher</Text>
      <TextInput {...searchInputProps(query, onQuery)} />
      <FilterRow items={filterOptions} active={trade} onSelect={onTrade} />
    </BottomSheet>
  );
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
  const router = useRouter();
  const onPress = () => router.push(personPath(person.name));
  return (
    <Pressable {...personRowProps(onPress)}>
      <Avatar seed={person.initials} size={44} />
      <PersonInfo person={person} />
    </Pressable>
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
