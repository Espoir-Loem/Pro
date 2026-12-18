export function creatorProfileProps(author: string, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Voir le profil de " + author,
    onPress,
    hitSlop: 10,
    className: "rounded-full",
  };
}

export function authorNameProps(author: string, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Voir le profil de " + author,
    onPress,
    hitSlop: 6,
  };
}
