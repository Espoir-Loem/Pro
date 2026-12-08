import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { useScreenCornerRadius } from "../utils/screenCornerRadius";
import { sheetCornerStyle } from "../utils/sheet";

type Props = { visible: boolean; onClose: () => void; children: ReactNode };

export function BottomSheet({ visible, onClose, children }: Props) {
  return (
    <Modal {...modalProps(visible, onClose)}>
      <View className="flex-1 justify-end">
        <Overlay onClose={onClose} />
        <Card>{children}</Card>
      </View>
    </Modal>
  );
}

function Overlay({ onClose }: { onClose: () => void }) {
  return <Pressable {...overlayProps(onClose)} />;
}

function overlayProps(onClose: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Fermer le sheet",
    onPress: onClose,
    className: "absolute top-0 right-0 bottom-0 left-0 bg-ink/20",
  };
}

function Card({ children }: { children: ReactNode }) {
  const screenCornerRadius = useScreenCornerRadius();
  return <CardFrame radius={screenCornerRadius}>{children}</CardFrame>;
}

function CardFrame({ radius, children }: { radius: number | null; children: ReactNode }) {
  return (
    <View className="h-[92%] border-t border-line bg-surface p-4" style={sheetCornerStyle(radius)}>
      {children}
    </View>
  );
}

function modalProps(visible: boolean, onClose: () => void) {
  return {
    transparent: true,
    animationType: "slide" as const,
    visible,
    onRequestClose: onClose,
    accessibilityViewIsModal: true,
  };
}
