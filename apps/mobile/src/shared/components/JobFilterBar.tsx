import { ScrollView } from "react-native";
import { jobFilterChips } from "../utils/jobFilters";
import type { Props } from "../types/components/JobFilterBar";
import { JobFilterChip } from "./JobFilterChip";

export function JobFilterBar({ filters }: Props) {
  return (
    <ScrollView
      key={filters.selected.join("|")}
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4 mt-3"
      contentContainerClassName="gap-2 px-4"
      accessibilityLabel="Filtres des offres"
    >
      {jobFilterChips(filters.selected).map((option) => (
        <JobFilterChip
          key={option}
          label={option}
          active={filters.selected.includes(option)}
          onPress={() => filters.toggle(option)}
        />
      ))}
    </ScrollView>
  );
}
