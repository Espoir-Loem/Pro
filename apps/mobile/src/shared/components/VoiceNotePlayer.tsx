import { Pressable, Text, View } from "react-native";
import { useVoicePlayer } from "../hooks/useVoicePlayer";
import { waveformBars } from "../utils/voiceNote";
import { voiceColors } from "../utils/voiceTone";
import type { VoiceNotePlayerProps } from "../types/components/VoiceNote";
import { AppIcon } from "./AppIcon";

/** Voice note in a bubble, as in WhatsApp: play button, progress line, length. */
export function VoiceNotePlayer({ note, tone }: VoiceNotePlayerProps) {
  const voice = useVoicePlayer(note);
  const { fore, track } = voiceColors(tone);
  return (
    <View className="w-[210px] flex-row items-center gap-3 py-1">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={voice.playing ? "Mettre la note en pause" : "Écouter la note vocale"}
        onPress={voice.toggle}
        className="h-9 w-9 items-center justify-center"
      >
        <AppIcon name={voice.playing ? "pause.fill" : "play.fill"} size={26} tintColor={fore} />
      </Pressable>
      <View className="flex-1 gap-1">
        <Waveform progress={voice.progress} fore={fore} track={track} />
        <Text className="text-xs" style={{ color: fore }}>
          {voice.label}
        </Text>
      </View>
    </View>
  );
}

function Waveform({ progress, fore, track }: { progress: number; fore: string; track: string }) {
  return (
    <View className="h-8 flex-row items-center gap-[2px]">
      {waveformBars(progress).map((bar, index) => (
        <View
          key={index}
          className="w-[2.5px] rounded-full"
          style={{ height: bar.height, backgroundColor: bar.played ? fore : track }}
        />
      ))}
    </View>
  );
}
