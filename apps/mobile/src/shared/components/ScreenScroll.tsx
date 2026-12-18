import { ScrollView } from "react-native";
import { useHeaderPadding } from "../hooks/useHeaderPadding";
import type { Props } from "../types/components/ScreenScroll";

export function ScreenScroll({ children, padded = true, headerPadding = true }: Props) {
  const paddingTop = useHeaderPadding();
  return (
    <ScrollView {...scrollProps(headerPadding ? paddingTop : 0, padded)}>{children}</ScrollView>
  );
}

function scrollProps(paddingTop: number, padded: boolean) {
  return {
    className: "flex-1 bg-canvas",
    contentContainerStyle: { paddingTop },
    contentContainerClassName: padded ? "px-4 pb-8" : "pb-8",
    decelerationRate: "fast" as const,
  };
}
