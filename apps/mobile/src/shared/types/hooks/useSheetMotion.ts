import type { PanGestureConfig } from "react-native-gesture-handler";
import type { SharedValue } from "react-native-reanimated";

export type SheetDragConfig = PanGestureConfig;

export type SheetMotionValues = {
  offset: SharedValue<number>;
  closing: SharedValue<boolean>;
  height: number;
};

export type SheetMotion = SheetMotionValues & {
  mounted: boolean;
  unmount: () => void;
};

export type SheetReleaseTarget = SheetMotionValues & {
  unmount: () => void;
  onClose: () => void;
};

export type SetMounted = (mounted: boolean) => void;
