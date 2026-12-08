import { useSafeAreaInsets } from "react-native-safe-area-context";
import { headerPadding } from "../utils/headerLayout";

export function useHeaderPadding(): number {
  const insets = useSafeAreaInsets();
  return headerPadding(insets.top);
}
