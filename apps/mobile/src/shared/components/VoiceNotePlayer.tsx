import { Pressable, Text, View } from "react-native";
import { useVoicePlayer } from "../hooks/useVoicePlayer";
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
        <View className="h-[3px] rounded-full" style={{ backgroundColor: track }}>
          <View
            className="h-[3px] rounded-full"
            style={{ width: `${voice.progress * 100}%`, backgroundColor: fore }}
          />
        </View>
        <Text className="text-xs" style={{ color: fore }}>
          {voice.label}
        </Text>
      </View>
    </View>
  );
}
