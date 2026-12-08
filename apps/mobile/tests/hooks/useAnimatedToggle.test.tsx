import { act } from "react";
import { expect, it, vi } from "vitest";
import { renderHook } from "./renderHook";

const reactNative = vi.hoisted(() => ({ configureNext: vi.fn(), easeInEaseOut: {} }));

vi.mock("react-native", () => ({
  LayoutAnimation: {
    Presets: { easeInEaseOut: reactNative.easeInEaseOut },
    configureNext: reactNative.configureNext,
  },
  Platform: { OS: "web" },
  UIManager: {},
}));

it("anime les changements de hauteur", testHeightAnimation);

async function testHeightAnimation() {
  const { useAnimatedToggle } = await import("../../src/shared/hooks/useAnimatedToggle");
  const hooks = renderHook(() => useAnimatedToggle(false));
  act(() => hooks.value.toggle());
  expect(reactNative.configureNext).toHaveBeenCalledWith(reactNative.easeInEaseOut);
  expect(hooks.value.value).toBe(true);
}
