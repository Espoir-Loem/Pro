import type {
  CameraOptions,
  CameraToolChoice,
  Countdown,
  FrameRatio,
  MaxDurationSec,
} from "../types/utils/cameraOptions";

/** Camera tools as the page opens: no torch, no countdown, full frame, no guides. */
export const defaultCameraOptions: CameraOptions = {
  torch: false,
  countdown: 0,
  mirror: false,
  maxDurationSec: 60,
  ratio: "full",
  grid: false,
};

/** Next countdown on tap: off, three seconds, ten seconds, then off again. */
export function cycleCountdown(countdown: Countdown): Countdown {
  if (countdown === 0) return 3;
  return countdown === 3 ? 10 : 0;
}

/** Next recording ceiling on tap: 15, 60, then 180 seconds, then back to 15. */
export function cycleDuration(seconds: MaxDurationSec): MaxDurationSec {
  if (seconds === 15) return 60;
  return seconds === 60 ? 180 : 15;
}

/** Next frame ratio on tap: full height, then the three vertical ratios. */
export function cycleRatio(ratio: FrameRatio): FrameRatio {
  if (ratio === "full") return "9:16";
  if (ratio === "9:16") return "4:5";
  return ratio === "4:5" ? "1:1" : "full";
}

/** Height of the framed band for a given width and ratio, zero when the frame is full. */
export function frameHeightForWidth(width: number, ratio: FrameRatio): number {
  if (ratio === "full") return 0;
  if (ratio === "9:16") return (width * 16) / 9;
  return ratio === "4:5" ? (width * 5) / 4 : width;
}

/** The six right rail tools with their current value and on state. */
export function cameraToolChoices(options: CameraOptions): CameraToolChoice[] {
  return [
    torchChoice(options),
    countdownChoice(options),
    mirrorChoice(options),
    durationChoice(options),
    ratioChoice(options),
    gridChoice(options),
  ];
}

function torchChoice(options: CameraOptions): CameraToolChoice {
  return {
    key: "torch",
    title: "Torche",
    icon: "flashlight.on.fill",
    valueLabel: "",
    active: options.torch,
  };
}

function countdownChoice(options: CameraOptions): CameraToolChoice {
  return {
    key: "countdown",
    title: "Minuteur",
    icon: "timer",
    valueLabel: options.countdown === 0 ? "" : `${options.countdown}s`,
    active: options.countdown > 0,
  };
}

function mirrorChoice(options: CameraOptions): CameraToolChoice {
  return {
    key: "mirror",
    title: "Miroir",
    icon: "arrow.left.and.right",
    valueLabel: "",
    active: options.mirror,
  };
}

function durationChoice(options: CameraOptions): CameraToolChoice {
  return {
    key: "duration",
    title: "Durée",
    icon: "clock",
    valueLabel: `${options.maxDurationSec}s`,
    active: options.maxDurationSec !== 60,
  };
}

function ratioChoice(options: CameraOptions): CameraToolChoice {
  return {
    key: "ratio",
    title: "Cadre",
    icon: "aspectratio",
    valueLabel: options.ratio === "full" ? "" : options.ratio,
    active: options.ratio !== "full",
  };
}

function gridChoice(options: CameraOptions): CameraToolChoice {
  return { key: "grid", title: "Grille", icon: "grid", valueLabel: "", active: options.grid };
}
