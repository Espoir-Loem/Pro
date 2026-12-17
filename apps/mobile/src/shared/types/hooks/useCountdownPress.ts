import type { Dispatch, SetStateAction } from "react";
import type { Countdown } from "../utils/cameraOptions";

/** Shutter wrapper with an optional countdown: press starts it, press again cancels it. */
export type CountdownPress = { press: () => void; left: number };

export type CountdownSchedule = {
  seconds: Countdown;
  execute: () => void;
  timers: ReturnType<typeof setTimeout>[];
  setLeft: Dispatch<SetStateAction<number>>;
};

export type CountdownTick = CountdownSchedule & { elapsed: number };
