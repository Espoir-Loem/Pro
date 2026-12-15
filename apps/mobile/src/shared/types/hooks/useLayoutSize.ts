import type { LayoutChangeEvent } from "react-native";

export type LayoutSize = { width: number; height: number };

export type LayoutSizeState = { size: LayoutSize; onLayout: (event: LayoutChangeEvent) => void };
