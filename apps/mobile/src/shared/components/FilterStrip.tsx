import { ScrollView } from "react-native";
import { editPresetHandler, entryIsActive, pickFilterEntry } from "../utils/createFlow";
import { filterEntries } from "../utils/filters";
import type { FilterStripProps } from "../types/components/CreatePage";
import { FilterCreateButton, FilterThumb } from "./FilterThumb";

/** Filters in one swipeable row of photo thumbnails, the active one ringed. */
export function FilterStrip({ flow, onCreate, onEdit }: FilterStripProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="grow justify-center gap-3 px-4"
      accessibilityRole="radiogroup"
      accessibilityLabel="Filtres"
    >
      {filterEntries(flow.customFilters).map((entry) => (
        <FilterThumb
          key={entry.key}
          entry={entry}
          active={entryIsActive(entry, flow)}
          onPress={() => pickFilterEntry(flow, entry)}
          onLongPress={editPresetHandler(entry, onEdit)}
        />
      ))}
      <FilterCreateButton onPress={onCreate} />
    </ScrollView>
  );
}
