import { useState } from "react";
import {
  cycleCountdown,
  cycleDuration,
  cycleRatio,
  defaultCameraOptions,
} from "../utils/cameraOptions";
import type { CameraOptionsControls, SetCameraOptions } from "../types/hooks/useCameraOptions";
import type { CameraOptions } from "../types/utils/cameraOptions";

/** Camera tools of the right rail: torch, countdown, mirror, duration, ratio and grid. */
export function useCameraOptions(): CameraOptionsControls {
  const [options, setOptions] = useState<CameraOptions>(defaultCameraOptions);
  return { options, ...toggles(setOptions), ...cycles(setOptions) };
}

function toggles(setOptions: SetCameraOptions) {
  return {
    toggleTorch: () => setOptions((current) => ({ ...current, torch: !current.torch })),
    toggleMirror: () => setOptions((current) => ({ ...current, mirror: !current.mirror })),
    toggleGrid: () => setOptions((current) => ({ ...current, grid: !current.grid })),
  };
}

function cycles(setOptions: SetCameraOptions) {
  return {
    cycleCountdown: () => cycle(setOptions, "countdown", cycleCountdown),
    cycleDuration: () => cycle(setOptions, "maxDurationSec", cycleDuration),
    cycleRatio: () => cycle(setOptions, "ratio", cycleRatio),
  };
}

function cycle<K extends keyof CameraOptions>(
  setOptions: SetCameraOptions,
  key: K,
  next: (value: CameraOptions[K]) => CameraOptions[K],
) {
  setOptions((current) => ({ ...current, [key]: next(current[key]) }));
}
