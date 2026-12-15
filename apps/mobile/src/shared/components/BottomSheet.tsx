import { Modal, Pressable, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { withUniwind } from "uniwind";
import { useScreenCornerRadius } from "../utils/screenCornerRadius";
import { sheetCornerStyle } from "../utils/sheet";
import { SheetDragContext } from "../utils/sheetDragContext";
import { useSheetDrag } from "../hooks/useSheetDrag";
import { useSheetMotion } from "../hooks/useSheetMotion";
import { useSheetStyles } from "../hooks/useSheetStyles";
import type { CardProps, OverlayProps, Props } from "../types/components/BottomSheet";
import { SheetDragZone } from "./SheetDragZone";

const AnimatedView = withUniwind(Animated.View);
const rootStyle = { flex: 1, justifyContent: "flex-end" as const };

export function BottomSheet({ visible, onClose, children }: Props) {
  const motion = useSheetMotion(visible);
  const drag = useSheetDrag(motion, onClose);
  const styles = useSheetStyles(motion);
  return (
    <Modal {...modalProps(motion.mounted, onClose)}>
      <GestureHandlerRootView style={rootStyle}>
        <Overlay onClose={onClose} style={styles.backdrop} />
        <SheetDragContext value={drag}>
          <Card style={styles.card}>{children}</Card>
        </SheetDragContext>
      </GestureHandlerRootView>
    </Modal>
  );
}

function Overlay({ onClose, style }: OverlayProps) {
  return (
    <AnimatedView className="absolute top-0 right-0 bottom-0 left-0 bg-ink/20" style={style}>
      <Pressable {...overlayProps(onClose)} />
    </AnimatedView>
  );
}

function overlayProps(onClose: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Fermer le sheet",
    onPress: onClose,
    className: "flex-1",
  };
}

function Card({ style, children }: CardProps) {
  const screenCornerRadius = useScreenCornerRadius();
  return (
    <AnimatedView
      className="h-[92%] border-t border-line bg-surface px-4 pb-4"
      style={[sheetCornerStyle(screenCornerRadius), style]}
    >
      <Grabber />
      {children}
    </AnimatedView>
  );
}

function Grabber() {
  return (
    <SheetDragZone>
      <View className="items-center pt-2 pb-2" importantForAccessibility="no-hide-descendants">
        <View className="h-[5px] w-9 rounded-full bg-line" />
      </View>
    </SheetDragZone>
  );
}

function modalProps(visible: boolean, onClose: () => void) {
  return {
    transparent: true,
    animationType: "none" as const,
    statusBarTranslucent: true,
    navigationBarTranslucent: true,
    visible,
    onRequestClose: onClose,
    accessibilityViewIsModal: true,
  };
}
