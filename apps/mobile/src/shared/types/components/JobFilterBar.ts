import type { JobFilters } from "../hooks/useJobFilters";

export type Props = { filters: JobFilters };

export type ChipProps = { label: string; onRemove: () => void };

export type AddProps = { onPress: () => void };
