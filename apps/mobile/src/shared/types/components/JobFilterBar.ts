import type { JobFilters } from "../hooks/useJobFilters";

export type Props = { filters: JobFilters };

export type TagProps = { label: string; active: boolean; onPress: () => void };

export type AddProps = { onPress: () => void };

export type ChosenProps = { selected: string[]; onRemove: (value: string) => void };
