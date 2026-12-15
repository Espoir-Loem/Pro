import { expect, it, vi } from "vitest";

const native = vi.hoisted(() => ({ get: vi.fn() }));
vi.mock("react-native", () => ({ TurboModuleRegistry: native }));

it("voit la caméra native seulement quand Nitro est installé", testInstalled);

async function testInstalled() {
  const { visionCameraInstalled } = await import("../src/shared/utils/cameraBackend");
  native.get.mockReturnValue(null);
  expect(visionCameraInstalled()).toBe(false);
  native.get.mockReturnValue({});
  expect(visionCameraInstalled()).toBe(true);
  expect(native.get).toHaveBeenCalledWith("NitroModules");
}
