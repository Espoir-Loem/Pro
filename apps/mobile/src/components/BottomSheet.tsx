import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { useScreenCornerRadius } from "../screenCornerRadius";

type Props = { visible: boolean; onClose: () => void; children: ReactNode };

export function BottomSheet({ visible, onClose, children }: Props) {
  return (
    <Modal {...modalProps(visible, onClose)}>
      <SheetContent onClose={onClose}>{children}</SheetContent>
    </Modal>
  );
}

function SheetContent({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  return (
    <View className="flex-1 justify-end">
      <SheetOverlay onClose={onClose} />
      <SheetCard>{children}</SheetCard>
    </View>
  );
}

function SheetOverlay({ onClose }: { onClose: () => void }) {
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

function SheetCard({ children }: { children: ReactNode }) {
  const screenCornerRadius = useScreenCornerRadius();
  return <SheetCardFrame screenCornerRadius={screenCornerRadius}>{children}</SheetCardFrame>;
}

function SheetCardFrame({ screenCornerRadius, children }: SheetCardFrameProps) {
  return (
    <View
      className="h-[92%] border-t border-line bg-surface p-4"
      style={sheetCornerStyle(screenCornerRadius)}
    >
      {children}
    </View>
  );
}

type SheetCardFrameProps = { screenCornerRadius: number | null; children: ReactNode };

function sheetCornerStyle(screenCornerRadius: number | null) {
  const radius = screenCornerRadius ?? 22;
  return { borderTopLeftRadius: radius, borderTopRightRadius: radius };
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
