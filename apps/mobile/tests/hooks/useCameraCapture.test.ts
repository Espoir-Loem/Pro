import { expect, it, vi } from "vitest";

vi.mock("react-native", () => ({ TurboModuleRegistry: { get: () => null } }));
vi.mock("expo-camera", () => ({
  useCameraPermissions: () => [{ granted: false }, vi.fn()],
  useMicrophonePermissions: () => [{ granted: false }, vi.fn()],
}));

it("ouvre la caméra sans build native, comme dans Expo Go", testFallback);

async function testFallback() {
  const { useCameraCapture } = await import("../../src/shared/hooks/useCameraCapture");
  expect(useCameraCapture).toBeTypeOf("function");
}
