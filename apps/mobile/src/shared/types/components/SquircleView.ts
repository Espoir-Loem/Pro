import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { SquircleSpec } from "../utils/squircle";

export type Props = SquircleSpec & {
  className?: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};
