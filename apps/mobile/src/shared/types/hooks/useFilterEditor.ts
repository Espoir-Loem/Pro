import type { CustomFilter, CustomFilterParams } from "../utils/customFilters";

/** Local state of the personal filter editor overlay. */
export type FilterEditorUi = {
  open: boolean;
  editing: CustomFilter | null;
  preview: CustomFilterParams | null;
};

export type FilterEditorControls = FilterEditorUi & {
  openCreate: () => void;
  openEdit: (preset: CustomFilter) => void;
  setPreview: (params: CustomFilterParams | null) => void;
  close: () => void;
  save: (preset: CustomFilter) => void;
  remove: (id: string) => void;
};

export type PatchFilterEditor = (patch: Partial<FilterEditorUi>) => void;
