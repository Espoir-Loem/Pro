import { space } from "./theme";

export function backBarStyle(topInset: number) {
  return { paddingTop: topInset + space.md };
}

export function backButtonProps(onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Retour",
    onPress,
    hitSlop: 8,
    className: "h-10 w-10 items-center justify-center",
  };
}
