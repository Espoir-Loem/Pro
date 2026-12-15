import type { KeyboardEventPair } from "../types/utils/keyboard";

/** iOS announces the keyboard before it moves; Android only once it is shown. */
export function keyboardEvents(os: string): KeyboardEventPair {
  if (os === "ios") return { show: "keyboardWillShow", hide: "keyboardWillHide" };
  return { show: "keyboardDidShow", hide: "keyboardDidHide" };
}

/** Room to leave under a field, the safe area already being kept below it. */
export function keyboardLift(keyboardHeight: number, inset: number): number {
  return Math.max(0, keyboardHeight - inset);
}

/** Duration of the lift, the one the system gives or a quarter second. */
export function keyboardDuration(duration: number | undefined): number {
  return duration !== undefined && duration > 0 ? duration : 250;
}
