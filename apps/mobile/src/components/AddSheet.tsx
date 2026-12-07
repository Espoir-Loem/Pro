import { Pressable, ScrollView, Text, View } from "react-native";
import { PublishForm } from "../screens/PublishScreen";

import { BottomSheet } from "./BottomSheet";

type Props = { visible: boolean; onClose: () => void };

export function AddSheet({ visible, onClose }: Props) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <AddSheetContent onClose={onClose} />
    </BottomSheet>
  );
}

function AddSheetContent({ onClose }: { onClose: () => void }) {
  return (
    <>
      <AddSheetHeader onClose={onClose} />
      <ScrollView className="flex-1" contentContainerClassName="gap-3 pb-8">
        <PublishForm />
      </ScrollView>
    </>
  );
}

function AddSheetHeader({ onClose }: { onClose: () => void }) {
  return (
    <View className="mb-3 flex-row items-center justify-end border-b border-line">
      <CloseButton onClose={onClose} />
    </View>
  );
}

function CloseButton({ onClose }: { onClose: () => void }) {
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
