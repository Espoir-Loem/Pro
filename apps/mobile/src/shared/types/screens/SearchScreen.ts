export type SearchViewProps = {
  query: string;
  trade: string;
  filtersOpen: boolean;
  setQuery: (value: string) => void;
  setTrade: (value: string) => void;
  setFiltersOpen: (open: boolean) => void;
};

export type FiltersSheetProps = {
  visible: boolean;
  query: string;
  trade: string;
  onQuery: (value: string) => void;
  onTrade: (value: string) => void;
  onClose: () => void;
};
