import { useWindowDimensions } from "react-native";
import { cardMinHeight } from "../utils/eventCard";

/** Event card height: at least 60% of the viewport, read from the window. */
export function useCardMinHeight(): number {
  return cardMinHeight(useWindowDimensions().height);
}
