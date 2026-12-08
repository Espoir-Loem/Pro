import { ScrollView } from "react-native";
import { Chip } from "./Chip";
import type { Props } from "../types/components/FilterRow";

const scrollProps = {
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerClassName: "gap-2 py-1",
};

export function FilterRow({ items, active, onSelect }: Props) {
  return (
    <ScrollView {...scrollProps}>
      <Chips items={items} active={active} onSelect={onSelect} />
    </ScrollView>
  );
}

function Chips({ items, active, onSelect }: Props) {
  const chips = items.map((item) => (
    <Chip key={item} label={item} active={item === active} onPress={() => onSelect(item)} />
  ));
  return <>{chips}</>;
}
