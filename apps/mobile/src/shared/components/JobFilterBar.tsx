import { ScrollView } from "react-native";
import type { Props } from "../types/components/JobFilterBar";
import { JobFilterAdd, JobFilterChip } from "./JobFilterChip";

export function JobFilterBar({ filters }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="-mx-4 mt-3"
      contentContainerClassName="gap-2 px-4"
      accessibilityLabel="Filtres des offres"
    >
      {filters.selected.map((value) => (
        <JobFilterChip key={value} label={value} onRemove={() => filters.remove(value)} />
      ))}
      <JobFilterAdd onPress={filters.picker.show} />
    </ScrollView>
  );
}
