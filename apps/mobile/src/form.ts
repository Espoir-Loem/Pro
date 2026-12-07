import type { TextStyle } from "react-native";
import { colors, radius, space } from "./theme";

export const inputProps = {
  placeholderTextColor: colors.muted,
  style: {
    marginTop: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: space.md,
    color: colors.ink,
    fontSize: 14,
  } satisfies TextStyle,
};
