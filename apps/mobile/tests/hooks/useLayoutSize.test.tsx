import { act } from "react";
import type { LayoutChangeEvent } from "react-native";
import { expect, it } from "vitest";
import { useLayoutSize } from "../../src/shared/hooks/useLayoutSize";
import { renderHook } from "./renderHook";

it("garde la taille mesurée et ignore une mesure identique", testSize);

function layout(width: number, height: number) {
  return { nativeEvent: { layout: { x: 0, y: 0, width, height } } } as LayoutChangeEvent;
}

function testSize() {
  const hooks = renderHook(() => useLayoutSize());
  expect(hooks.value.size).toEqual({ width: 0, height: 0 });
  act(() => hooks.value.onLayout(layout(120, 80)));
  const first = hooks.value.size;
  expect(first).toEqual({ width: 120, height: 80 });
  act(() => hooks.value.onLayout(layout(120, 80)));
  expect(hooks.value.size).toBe(first);
}
