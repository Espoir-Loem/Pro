import { useCallback, useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import type { LayoutSize, LayoutSizeState } from "../types/hooks/useLayoutSize";

/** Measured size of a view, updated only when it actually changes. */
export function useLayoutSize(): LayoutSizeState {
  const [size, setSize] = useState<LayoutSize>({ width: 0, height: 0 });
  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((current) =>
      current.width === width && current.height === height ? current : { width, height },
    );
  }, []);
  return { size, onLayout };
}
