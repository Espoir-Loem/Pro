import { ScrollView } from "react-native";
import type { Props } from "../types/components/ScreenScroll";

export function ScreenScroll({ children, padded = true }: Props) {
  return <ScrollView {...scrollProps(padded)}>{children}</ScrollView>;
}

function scrollProps(padded: boolean) {
  return {
    className: "flex-1 bg-canvas",
    contentContainerClassName: padded ? "px-4 pb-8" : "pb-8",
  };
}
