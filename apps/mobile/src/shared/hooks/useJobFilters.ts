import { useCallback, useState, type Dispatch, type SetStateAction } from "react";
import type { JobFilterPicker, JobFilters } from "../types/hooks/useJobFilters";
import { toggleJobFilter } from "../utils/jobFilters";

/** Filters shown above the offer list, chosen in the filter sheet. */
export function useJobFilters(): JobFilters {
  const [selected, setSelected] = useState<string[]>([]);
  const remove = useCallback(
    (value: string) => setSelected((current) => toggleJobFilter(current, value)),
    [],
  );
  return { selected, remove, picker: useFilterPicker(selected, setSelected) };
}

/** Draft selection of the filter sheet, applied only on validation. */
function useFilterPicker(selected: string[], onApply: (values: string[]) => void): JobFilterPicker {
  const [draft, setDraft] = useState<string[] | null>(null);
  return {
    open: draft !== null,
    draft: draft ?? [],
    ...pickerActions(draft, setDraft, selected, onApply),
  };
}

function pickerActions(
  draft: string[] | null,
  setDraft: Dispatch<SetStateAction<string[] | null>>,
  selected: string[],
  onApply: (values: string[]) => void,
) {
  const toggle = (value: string) => setDraft((current) => toggleJobFilter(current ?? [], value));
  const apply = () => (onApply(draft ?? []), setDraft(null));
  return { toggle, apply, show: () => setDraft(selected), close: () => setDraft(null) };
}
