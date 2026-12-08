import type { ReactNode } from "react";
import { ScrollView } from "react-native";
import { useHeaderPadding } from "../hooks/useHeaderPadding";

type Props = { children: ReactNode; padded?: boolean };

export function ScreenScroll({ children, padded = true }: Props) {
  const paddingTop = useHeaderPadding();
  return <ScrollView {...scrollProps(paddingTop, padded)}>{children}</ScrollView>;
}

function scrollProps(paddingTop: number, padded: boolean) {
  return {
    className: "flex-1 bg-canvas",
    contentContainerStyle: { paddingTop },
    contentContainerClassName: padded ? "px-4 pb-8" : "pb-8",
  };
}
