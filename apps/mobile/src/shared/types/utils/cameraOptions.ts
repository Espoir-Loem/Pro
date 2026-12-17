import type { SymbolName } from "./platformSymbol";

export type Countdown = 0 | 3 | 10;

export type MaxDurationSec = 15 | 60 | 180;

export type FrameRatio = "full" | "9:16" | "4:5" | "1:1";

/** Tools of the camera, set from the right rail of the viewfinder. */
export type CameraOptions = {
  torch: boolean;
  countdown: Countdown;
  mirror: boolean;
  maxDurationSec: MaxDurationSec;
  ratio: FrameRatio;
  grid: boolean;
};

export type CameraToolKey = "torch" | "countdown" | "mirror" | "duration" | "ratio" | "grid";

export type CameraToolChoice = {
  key: CameraToolKey;
  title: string;
  icon: SymbolName;
  valueLabel: string;
  active: boolean;
};
