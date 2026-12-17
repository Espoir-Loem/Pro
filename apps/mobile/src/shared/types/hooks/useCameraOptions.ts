import type { CameraOptions } from "../utils/cameraOptions";
import type { Dispatch, SetStateAction } from "react";

/** State setter of the camera tools hook. */
export type SetCameraOptions = Dispatch<SetStateAction<CameraOptions>>;

/** Camera tools state and its tap actions, from the right rail. */
export type CameraOptionsControls = {
  options: CameraOptions;
  toggleTorch: () => void;
  cycleCountdown: () => void;
  toggleMirror: () => void;
  cycleDuration: () => void;
  cycleRatio: () => void;
  toggleGrid: () => void;
};
