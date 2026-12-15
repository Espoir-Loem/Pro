import { Pressable, ScrollView, Text } from "react-native";
import { modeLabelClass } from "../utils/createPage";
import type { ModeBarProps, ModeLabelProps } from "../types/components/CreatePage";

/** A horizontal scroll view grows by default; the bar keeps the height of its labels. */
const unstretched = { flexGrow: 0 };

/** Video, photo and text in one row under the camera, as in TikTok. */
export function CreateModeBar({ choices, active, tone, onChoose }: ModeBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={unstretched}
      contentContainerClassName="grow justify-center gap-6 px-6"
    >
      {choices.map((choice) => (
        <ModeLabel
          key={choice.mode}
          choice={choice}
          active={choice.mode === active}
          tone={tone}
          onChoose={onChoose}
        />
      ))}
    </ScrollView>
  );
}

function ModeLabel({ choice, active, tone, onChoose }: ModeLabelProps) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active, disabled: choice.locked }}
      accessibilityLabel={choice.title}
      disabled={choice.locked}
      onPress={() => onChoose(choice.mode)}
      hitSlop={10}
      className={`py-2 ${choice.locked ? "opacity-40" : ""}`}
    >
      <Text className={modeLabelClass(active, tone)}>{choice.title}</Text>
    </Pressable>
  );
}
