import { ScrollView } from "react-native";
import { editPresetHandler, entryIsActive, pickFilterEntry } from "../utils/createFlow";
import { filterEntries } from "../utils/filters";
import type { CameraFilterRailProps } from "../types/components/CreatePage";
import { FilterCreateButton, FilterThumb } from "./FilterThumb";

/** Scrolling column of filter circles on the right of the viewfinder. */
export function CameraFilterRail({ flow, onCreate, onEdit }: CameraFilterRailProps) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerClassName="items-center gap-3 py-1"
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
