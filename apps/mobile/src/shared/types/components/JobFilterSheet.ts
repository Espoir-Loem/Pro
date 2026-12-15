import type { JobFilterPicker } from "../hooks/useJobFilters";
import type { JobFilterGroup } from "../utils/jobFilters";

export type Props = { picker: JobFilterPicker };

export type GroupProps = {
  group: JobFilterGroup;
  draft: string[];
  onToggle: (value: string) => void;
};
