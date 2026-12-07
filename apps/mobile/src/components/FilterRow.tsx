import { ScrollView } from "react-native";
import tw from "../tw";
import { Chip } from "./Chip";

type Props = {
  items: string[];
  active: string;
  onSelect: (value: string) => void;
};

const scrollProps = {
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: tw`gap-2 py-1`,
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
