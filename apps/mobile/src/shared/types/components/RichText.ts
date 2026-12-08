import type { TextLayoutEvent } from "react-native";

export type Props = {
  value: string;
  className?: string | undefined;
  numberOfLines?: number | undefined;
  onTextLayout?: ((event: TextLayoutEvent) => void) | undefined;
};
