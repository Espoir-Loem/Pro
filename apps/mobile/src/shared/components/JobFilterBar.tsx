import { ScrollView } from "react-native";
import { jobFilterOptions } from "../utils/jobFilters";
import type { Props } from "../types/components/JobFilterBar";
import { Chip } from "./Chip";

export function JobFilterBar({ filters }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4 mt-3"
      contentContainerClassName="gap-2 px-4"
      accessibilityLabel="Filtres des offres"
    >
      <Chip label="Toutes" active={filters.selected.length === 0} onPress={filters.clear} />
      {jobFilterOptions.map((option) => (
        <Chip
          key={option}
          label={option}
          active={filters.selected.includes(option)}
          onPress={() => filters.toggle(option)}
        />
      ))}
    </ScrollView>
  );
}
