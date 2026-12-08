import { Pressable, Text } from "react-native";

export function SheetCloseButton({ onClose }: { onClose: () => void }) {
  return (
    <Pressable {...closeProps(onClose)}>
      <Text className="text-[12px] font-bold text-muted">Fermer</Text>
    </Pressable>
  );
}

function closeProps(onClose: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Fermer",
    onPress: onClose,
    hitSlop: 8,
  };
}
