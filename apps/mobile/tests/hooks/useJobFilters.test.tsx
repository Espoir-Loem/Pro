import { act } from "react";
import { expect, it } from "vitest";
import { useJobFilters } from "../../src/shared/hooks/useJobFilters";
import { renderHook } from "./renderHook";

it("applique la sélection du panneau seulement à la validation", testApply);
it("retire un filtre et abandonne un brouillon fermé", testRemoveAndCancel);

function testApply() {
  const hooks = renderHook(() => useJobFilters());
  act(() => hooks.value.picker.show());
  act(() => hooks.value.picker.toggle("Stage"));
  act(() => hooks.value.picker.toggle("Hybride"));
  expect(hooks.value.selected).toEqual([]);
  expect(hooks.value.picker.draft).toEqual(["Stage", "Hybride"]);
  act(() => hooks.value.picker.apply());
  expect(hooks.value).toMatchObject({ selected: ["Stage", "Hybride"], picker: { open: false } });
}

function testRemoveAndCancel() {
  const hooks = renderHook(() => useJobFilters());
  act(() => hooks.value.picker.show());
  act(() => hooks.value.picker.toggle("Stage"));
  act(() => hooks.value.picker.apply());
  act(() => hooks.value.remove("Stage"));
  act(() => hooks.value.picker.show());
  act(() => hooks.value.picker.toggle("CDI"));
  act(() => hooks.value.picker.close());
  expect(hooks.value).toMatchObject({ selected: [], picker: { open: false } });
}
