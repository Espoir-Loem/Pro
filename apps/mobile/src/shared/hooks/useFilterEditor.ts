import { useState } from "react";
import type { CreateFlow } from "../types/hooks/useCreateFlow";
import type {
  FilterEditorControls,
  FilterEditorUi,
  PatchFilterEditor,
} from "../types/hooks/useFilterEditor";
import type { CustomFilter, CustomFilterParams } from "../types/utils/customFilters";

const closed: FilterEditorUi = { open: false, editing: null, preview: null };

/** Editor of personal filter presets, shared by the camera and the review. */
export function useFilterEditor(flow: CreateFlow): FilterEditorControls {
  const [ui, setUi] = useState<FilterEditorUi>(closed);
  const patch: PatchFilterEditor = (next) => setUi((current) => ({ ...current, ...next }));
  return { ...ui, ...editorActions(flow, patch) };
}

function editorActions(flow: CreateFlow, patch: PatchFilterEditor) {
  return {
    openCreate: () => patch({ open: true, editing: null, preview: null }),
    openEdit: (preset: CustomFilter) => patch({ open: true, editing: preset, preview: null }),
    setPreview: (preview: CustomFilterParams | null) => patch({ preview }),
    close: () => patch(closed),
    save: (preset: CustomFilter) => savePreset(flow, patch, preset),
    remove: (id: string) => removePreset(flow, patch, id),
  };
}

function savePreset(flow: CreateFlow, patch: PatchFilterEditor, preset: CustomFilter) {
  flow.saveCustomFilter(preset);
  patch(closed);
}

function removePreset(flow: CreateFlow, patch: PatchFilterEditor, id: string) {
  flow.deleteCustomFilter(id);
  patch(closed);
}
