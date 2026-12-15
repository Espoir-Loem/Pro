import { useCallback, useState } from "react";
import type { JobFilters } from "../types/hooks/useJobFilters";
import { toggleJobFilter } from "../utils/jobFilters";

/** Filters chosen above the offer list. */
export function useJobFilters(): JobFilters {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = useCallback(
    (value: string) => setSelected((current) => toggleJobFilter(current, value)),
    [],
  );
  const clear = useCallback(() => setSelected([]), []);
  return { selected, toggle, clear };
}
