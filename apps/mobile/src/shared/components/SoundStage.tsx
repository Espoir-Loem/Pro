import { Pressable, ScrollView, Text } from "react-native";
import { feedSounds } from "../data/feedSounds";
import { colors } from "../utils/theme";
import type { CreateStageProps, SoundRowProps } from "../types/components/CreatePage";
import { AppIcon } from "./AppIcon";
import { SafeStage } from "./SafeStage";
import { StageHeader } from "./StageHeader";

/** Page of sounds laid over the next video, the original sound first. */
export function SoundStage({ flow }: CreateStageProps) {
  return (
    <SafeStage className="bg-surface">
      <StageHeader title="Sons" icon="chevron.left" onBack={flow.leaveSounds} />
      <ScrollView contentContainerClassName="gap-2 p-4">
        <SoundRow
          title="Original"
          active={flow.sound === null}
          onPress={() => flow.pickSound(null)}
        />
        {Object.values(feedSounds).map((sound) => (
          <SoundRow
            key={sound.id}
            title={`${sound.title} · ${sound.artist}`}
            active={sound.id === flow.sound}
            onPress={() => flow.pickSound(sound.id)}
          />
        ))}
      </ScrollView>
    </SafeStage>
  );
}

function SoundRow({ title, active, onPress }: SoundRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: active }}
      accessibilityLabel={title}
      onPress={onPress}
      className={`flex-row items-center gap-3 rounded-2xl border p-4 ${
        active ? "border-play bg-play/10" : "border-line"
      }`}
    >
      <AppIcon
        name={active ? "checkmark" : "music.note"}
        size={18}
        tintColor={active ? colors.accent : colors.muted}
      />
      <Text className={`flex-1 text-base text-ink ${active ? "font-bold" : ""}`}>{title}</Text>
    </Pressable>
  );
}
