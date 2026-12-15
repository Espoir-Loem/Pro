import { ScrollView, View } from "react-native";
import type { Props } from "../types/components/JobFilterBar";
import { JobFilterAdd, JobFilterTag } from "./JobFilterChip";

export function JobFilterBar({ filters }: Props) {
  return (
    <View className="-mr-4 mt-3 flex-row items-center gap-2">
      <JobFilterAdd onPress={filters.picker.show} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="gap-2 pr-4"
        accessibilityLabel="Filtres choisis"
      >
        {filters.selected.map((value) => (
          <JobFilterTag key={value} label={value} active onPress={() => filters.remove(value)} />
        ))}
      </ScrollView>
    </View>
  );
}
