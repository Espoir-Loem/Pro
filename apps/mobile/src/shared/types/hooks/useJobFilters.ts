export type JobFilters = {
  selected: string[];
  toggle: (value: string) => void;
  clear: () => void;
};
