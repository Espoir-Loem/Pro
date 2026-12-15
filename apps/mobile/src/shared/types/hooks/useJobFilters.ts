export type JobFilterPicker = {
  open: boolean;
  draft: string[];
  show: () => void;
  toggle: (value: string) => void;
  apply: () => void;
  close: () => void;
};

export type JobFilters = {
  selected: string[];
  remove: (value: string) => void;
  picker: JobFilterPicker;
};
