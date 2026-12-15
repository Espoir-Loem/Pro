import type { JobFilters } from "../hooks/useJobFilters";

export type Props = { filters: JobFilters };

export type ChipProps = { label: string; active: boolean; onPress: () => void };
