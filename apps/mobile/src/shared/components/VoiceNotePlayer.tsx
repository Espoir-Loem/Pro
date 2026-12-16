import { Pressable, Text, View } from "react-native";
import { useVoicePlayer } from "../hooks/useVoicePlayer";
import { waveformBars } from "../utils/voiceNote";
import { voiceColors } from "../utils/voiceTone";
import type { VoiceNotePlayerProps } from "../types/components/VoiceNote";
import { AppIcon } from "./AppIcon";

/** Voice note in a bubble, as in WhatsApp: round play button, waveform card, length on the right. */
export function VoiceNotePlayer({ note, tone }: VoiceNotePlayerProps) {
  const voice = useVoicePlayer(note);
  const { fore, track } = voiceColors(tone);
  return (
    <View className="w-[210px] flex-row items-center gap-2 py-1">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={voice.playing ? "Mettre la note en pause" : "Écouter la note vocale"}
        onPress={voice.toggle}
        className="h-8 w-8 items-center justify-center rounded-full"
        style={{ backgroundColor: track }}
      >
        <AppIcon name={voice.playing ? "pause.fill" : "play.fill"} size={18} tintColor={fore} />
      </Pressable>
      <View className="flex-1 rounded-xl border px-2 py-1.5" style={{ borderColor: track }}>
        <Waveform progress={voice.progress} fore={fore} track={track} />
      </View>
      <Text className="text-xs" style={{ color: fore }}>
        {voice.label}
      </Text>
    </View>
  );
}

function Waveform({ progress, fore, track }: { progress: number; fore: string; track: string }) {
  return (
    <View className="h-6 flex-row items-center gap-[2px]">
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
