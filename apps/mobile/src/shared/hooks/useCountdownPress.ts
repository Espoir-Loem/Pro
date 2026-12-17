import { useEffect, useRef, useState } from "react";
import type {
  CountdownPress,
  CountdownSchedule,
  CountdownTick,
} from "../types/hooks/useCountdownPress";
import type { Countdown } from "../types/utils/cameraOptions";

/** Shutter with an optional countdown: the first press starts it, a second press cancels it. */
export function useCountdownPress(seconds: Countdown, execute: () => void): CountdownPress {
  const [left, setLeft] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const press = () => fireOrCancel(left, { seconds, execute, timers: timers.current, setLeft });
  return { press, left };
}

function fireOrCancel(left: number, schedule: CountdownSchedule) {
  if (left > 0) return cancel(schedule);
  if (schedule.seconds > 0) return start(schedule);
  schedule.execute();
}

function cancel(schedule: CountdownSchedule) {
  schedule.timers.forEach(clearTimeout);
  schedule.timers.length = 0;
  schedule.setLeft(0);
}

function start(schedule: CountdownSchedule) {
  schedule.setLeft(schedule.seconds);
  for (let elapsed = 1; elapsed <= schedule.seconds; elapsed += 1)
    schedule.timers.push(scheduleTick(schedule, elapsed));
}

function scheduleTick(schedule: CountdownSchedule, elapsed: number) {
  return setTimeout(() => tick({ ...schedule, elapsed }), elapsed * 1000);
}

function tick(schedule: CountdownTick) {
  if (schedule.elapsed < schedule.seconds)
    return schedule.setLeft(schedule.seconds - schedule.elapsed);
  cancel(schedule);
  schedule.execute();
}
