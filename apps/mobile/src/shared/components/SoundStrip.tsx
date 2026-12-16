import { Pressable, ScrollView, Text } from "react-native";
import { feedSounds } from "../data/feedSounds";
import type { SoundChipProps, SoundStripProps } from "../types/components/CreatePage";

/** Sounds laid over the next filmed video, the original sound first, the chosen one ringed. */
export function SoundStrip({ active, onChoose }: SoundStripProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="gap-3 px-4"
      accessibilityRole="radiogroup"
      accessibilityLabel="Sons"
    >
      <SoundChip label="Original" active={active === null} onPress={() => onChoose(null)} />
      {Object.values(feedSounds).map((sound) => (
        <SoundChip
          key={sound.id}
          label={sound.title}
          active={sound.id === active}
          onPress={() => onChoose(sound.id)}
        />
      ))}
    </ScrollView>
  );
}

function SoundChip({ label, active, onPress }: SoundChipProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={`Son ${label}`}
      onPress={onPress}
      className={`rounded-full border px-4 py-2 ${active ? "border-play bg-play/20" : "border-play/30"}`}
    >
      <Text className={`text-sm text-play ${active ? "font-extrabold" : "font-semibold"}`}>
        {label}
      </Text>
    </Pressable>
  );
}
