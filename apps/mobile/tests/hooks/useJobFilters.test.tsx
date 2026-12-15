import { act } from "react";
import { expect, it } from "vitest";
import { useJobFilters } from "../../src/shared/hooks/useJobFilters";
import { renderHook } from "./renderHook";

it("active, retire puis efface les filtres", testFilters);

function testFilters() {
  const hooks = renderHook(() => useJobFilters());
  act(() => hooks.value.toggle("CDI"));
  act(() => hooks.value.toggle("Stage"));
  expect(hooks.value.selected).toEqual(["CDI", "Stage"]);
  act(() => hooks.value.toggle("CDI"));
  expect(hooks.value.selected).toEqual(["Stage"]);
  act(() => hooks.value.clear());
  expect(hooks.value.selected).toEqual([]);
}
