import { ScrollView, View } from "react-native";
import type { ChosenProps, Props } from "../types/components/JobFilterBar";
import { JobFilterAdd, JobFilterTag } from "./JobFilterChip";

/** Scroll area as wide as its tags, shrinking only when the row runs out of room. */
const hugContent = { flexGrow: 0, flexShrink: 1 } as const;

/** Chosen filters on the left; Add follows them, then stays pinned at the right edge. */
export function JobFilterBar({ filters }: Props) {
  return (
    <View className="mt-3 flex-row items-center gap-2">
      <ChosenFilters selected={filters.selected} onRemove={filters.remove} />
      <JobFilterAdd onPress={filters.picker.show} />
    </View>
  );
}

function ChosenFilters({ selected, onRemove }: ChosenProps) {
  if (selected.length === 0) return null;
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={hugContent}
      contentContainerClassName="gap-2"
      accessibilityLabel="Filtres choisis"
    >
      {selected.map((value) => (
        <JobFilterTag key={value} label={value} active onPress={() => onRemove(value)} />
      ))}
    </ScrollView>
  );
}
