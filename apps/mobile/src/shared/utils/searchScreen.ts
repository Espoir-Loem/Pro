import { copy } from "./copy";
import { colors } from "./theme";
import type { FiltersSheetProps, SearchViewProps } from "../types/screens/SearchScreen";

export function personRowProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    onPress,
    className: "flex-row items-center gap-3 rounded-[14px] border border-line bg-surface p-3",
  };
}

export function searchFabProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Rechercher et filtrer",
    onPress,
    className:
      "absolute bottom-6 right-4 h-14 w-14 items-center justify-center rounded-full bg-accent",
  };
}

export function searchInputProps(value: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder: copy.searchPlaceholder,
    placeholderTextColor: colors.muted,
    className: "mt-3 rounded-[14px] border border-line bg-surface px-3 py-3 text-[14px] text-ink",
  };
}

export function filtersSheetProps(props: SearchViewProps): FiltersSheetProps {
  return {
    visible: props.filtersOpen,
    query: props.query,
    trade: props.trade,
    onQuery: props.setQuery,
    onTrade: props.setTrade,
    onClose: () => props.setFiltersOpen(false),
  };
}
