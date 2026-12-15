import { Modal, Pressable, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { withUniwind } from "uniwind";
import { useScreenCornerRadius } from "../utils/screenCornerRadius";
import { sheetBottomPadding, sheetRadii } from "../utils/sheet";
import { SheetDragContext } from "../utils/sheetDragContext";
import { useSheetDrag } from "../hooks/useSheetDrag";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSheetClose, useSheetMotion } from "../hooks/useSheetMotion";
import { useSheetStyles } from "../hooks/useSheetStyles";
import type { CardProps, OverlayProps, Props } from "../types/components/BottomSheet";
import { KeyboardSpacer } from "./KeyboardSpacer";
import { SheetDragZone } from "./SheetDragZone";
import { SquircleView } from "./SquircleView";
import { colors } from "../utils/theme";

const AnimatedView = withUniwind(Animated.View);
const rootStyle = { flex: 1, justifyContent: "flex-end" as const };

export function BottomSheet({ visible, onClose, onBack, children }: Props) {
  const motion = useSheetMotion(visible, onClose);
  const drag = useSheetDrag(motion);
  const close = useSheetClose(motion);
  const styles = useSheetStyles(motion);
  return (
    <Modal {...modalProps(motion.mounted, onBack ?? close)}>
      <GestureHandlerRootView style={rootStyle}>
        <Overlay onClose={close} style={styles.backdrop} />
        <SheetDragContext value={{ drag, close }}>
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
  const insets = useSafeAreaInsets();
  return (
    <AnimatedView className="h-[92%]" style={style}>
      <SquircleView
        radii={sheetRadii(screenCornerRadius)}
        fill={colors.surface}
        stroke={colors.line}
        className="flex-1 px-4"
        style={sheetBottomPadding(insets.bottom)}
      >
        <Grabber />
        {children}
        <KeyboardSpacer />
      </SquircleView>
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
