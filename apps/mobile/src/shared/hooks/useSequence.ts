import { useCallback, useRef } from "react";

export function useSequence() {
  const sequence = useRef(0);
  return useCallback((prefix: string) => {
    sequence.current += 1;
    return prefix + "-" + sequence.current;
  }, []);
}
