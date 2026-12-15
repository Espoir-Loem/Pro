import { Pressable, ScrollView, Text } from "react-native";
import { modeLabelClass } from "../utils/createPage";
import type { ModeBarProps, ModeLabelProps } from "../types/components/CreatePage";

/** Modes of the create page in one swipeable row, as in a camera app. */
export function CreateModeBar({ choices, active, tone, onChoose }: ModeBarProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-6 px-6"
    >
      {choices.map((choice) => (
        <ModeLabel
          key={choice.kind}
          choice={choice}
          active={choice.kind === active}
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
      onPress={() => onChoose(choice.kind)}
      hitSlop={10}
      className={`py-2 ${choice.locked ? "opacity-40" : ""}`}
    >
      <Text className={modeLabelClass(active, tone)}>{choice.title}</Text>
    </Pressable>
  );
}
