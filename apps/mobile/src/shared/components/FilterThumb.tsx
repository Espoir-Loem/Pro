import { Pressable, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { placeholderImages } from "../data/placeholderImages";
import type { FilterCreateButtonProps, FilterThumbProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";
import { FilteredImage } from "./FilteredImage";
import { colors } from "../utils/theme";

const samplePhoto = placeholderImages["workspace-wood"];

/** One selectable filter: a real photo seen through its preset, ringed when chosen. */
export function FilterThumb(props: FilterThumbProps) {
  return <ThumbFace {...props} />;
}

function ThumbFace({ entry, active, onPress, onLongPress }: FilterThumbProps) {
  const scale = useSharedValue(1);
  const reduce = useReducedMotion();
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const handlers = thumbHandlers(scale, reduce);
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={`Filtre ${entry.label}`}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlers.pressIn}
      onPressOut={handlers.pressOut}
      className="w-16 items-center gap-1"
    >
      <Animated.View
        style={style}
        className={`h-14 w-14 overflow-hidden rounded-full border-2 ${active ? "border-play" : "border-transparent"}`}
      >
        <FilteredImage uri={samplePhoto} filter="none" spec={entry.spec} />
      </Animated.View>
      <ThumbLabel entry={entry} active={active} />
    </Pressable>
  );
}

function thumbHandlers(scale: SharedValue<number>, reduce: boolean) {
  return {
    pressIn: () => {
      if (!reduce) scale.value = withSpring(0.92, { damping: 18, stiffness: 400 });
    },
    pressOut: () => {
      scale.value = withSpring(1, { damping: 18, stiffness: 400 });
    },
  };
}

function ThumbLabel({ entry, active }: Pick<FilterThumbProps, "entry" | "active">) {
  return (
    <Text
      numberOfLines={1}
      className={`text-xs text-play ${active ? "font-extrabold" : "font-semibold"}`}
    >
      {entry.label}
    </Text>
  );
}

/** Entry that opens the personal filter editor. */
export function FilterCreateButton({ onPress }: FilterCreateButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Créer un filtre"
      onPress={onPress}
      className="w-16 items-center gap-1"
    >
      <View className="h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-play/60 bg-black/30">
        <AppIcon name="plus" size={20} tintColor={colors.play} />
      </View>
      <Text numberOfLines={1} className="text-xs font-semibold text-play">
        Créer
      </Text>
    </Pressable>
  );
}
