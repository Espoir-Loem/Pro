import { Pressable, ScrollView, Text, View } from "react-native";
import { cameraFilters } from "../utils/filters";
import type { FilterStripProps, FilterSwatchProps } from "../types/components/CreatePage";

/** Filters in one swipeable row of swatches, the active one ringed. */
export function FilterStrip({ active, onChoose }: FilterStripProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="grow justify-center gap-3 px-4"
      accessibilityRole="radiogroup"
      accessibilityLabel="Filtres"
    >
      {cameraFilters.map((filter) => (
        <FilterSwatch
          key={filter.id}
          {...filter}
          active={filter.id === active}
          onChoose={onChoose}
        />
      ))}
    </ScrollView>
  );
}

function FilterSwatch({ id, label, swatch, active, onChoose }: FilterSwatchProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={`Filtre ${label}`}
      onPress={() => onChoose(id)}
      className="w-16 items-center gap-1"
    >
      <View
        className={`h-14 w-14 rounded-full border-2 ${active ? "border-play" : "border-transparent"}`}
        style={{ backgroundColor: swatch }}
      />
      <Text className={`text-xs text-play ${active ? "font-extrabold" : "font-semibold"}`}>
        {label}
      </Text>
    </Pressable>
  );
}
