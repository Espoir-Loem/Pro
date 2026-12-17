import { act } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useCountdownPress } from "../../src/shared/hooks/useCountdownPress";
import { renderHook } from "./renderHook";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it("déclenche tout de suite sans minuteur", testImmediate);
it("compte à rebours puis déclenche", testCountdown);
it("annule au second appui", testCancel);

function testImmediate() {
  const run = vi.fn();
  const hook = renderHook(() => useCountdownPress(0, run));
  act(() => hook.value.press());
  expect(run).toHaveBeenCalledTimes(1);
  expect(hook.value.left).toBe(0);
}

function testCountdown() {
  const run = vi.fn();
  const hook = renderHook(() => useCountdownPress(3, run));
  act(() => hook.value.press());
  expect(hook.value.left).toBe(3);
  act(() => vi.advanceTimersByTime(1000));
  expect(hook.value.left).toBe(2);
  act(() => vi.advanceTimersByTime(2000));
  expect(run).toHaveBeenCalledTimes(1);
  expect(hook.value.left).toBe(0);
}

function testCancel() {
  const run = vi.fn();
  const hook = renderHook(() => useCountdownPress(3, run));
  act(() => hook.value.press());
  act(() => hook.value.press());
  act(() => vi.advanceTimersByTime(5000));
  expect(run).not.toHaveBeenCalled();
  expect(hook.value.left).toBe(0);
}
