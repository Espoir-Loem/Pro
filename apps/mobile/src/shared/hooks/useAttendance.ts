import { useState } from "react";
import type { Attendance } from "../types/hooks/useAttendance";

/** Local attendance toggle: the count includes the user once they join. */
export function useAttendance(initialCount: number): Attendance {
  const [going, setGoing] = useState(false);
  return {
    going,
    count: initialCount + (going ? 1 : 0),
    toggle: () => setGoing((current) => !current),
  };
}
