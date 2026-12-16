import { Pressable, Text, View } from "react-native";
import { useVoicePlayer } from "../hooks/useVoicePlayer";
import { waveformBars } from "../utils/voiceNote";
import { voiceColors } from "../utils/voiceTone";
import type { VoiceNotePlayerProps } from "../types/components/VoiceNote";
import { AppIcon } from "./AppIcon";

const playSize = 24;
const waveformSize = 20 * 2.5 + 19 * 2;
const timeSize = 30;
const cardWidth = playSize + waveformSize + timeSize + 2 * 8 + 2 * 8 + 2;

/** Voice note in a bubble, as in WhatsApp: round play, waveform and length in one card. */
export function VoiceNotePlayer({ note, tone }: VoiceNotePlayerProps) {
  const voice = useVoicePlayer(note);
  const { fore, track } = voiceColors(tone);
  return (
    <View
      className="mt-2 flex-row items-center gap-2 rounded-xl border px-2 py-1.5"
      style={{ borderColor: track, width: cardWidth }}
    >
      <PlayButton playing={voice.playing} onPress={voice.toggle} fore={fore} track={track} />
      <View className="flex-1">
        <Waveform progress={voice.progress} fore={fore} track={track} />
      </View>
      <Text className="text-xs" style={{ color: fore }}>
        {voice.label}
      </Text>
    </View>
  );
}

function PlayButton(props: { playing: boolean; onPress: () => void; fore: string; track: string }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.playing ? "Mettre la note en pause" : "Écouter la note vocale"}
      onPress={props.onPress}
      className="h-6 w-6 items-center justify-center rounded-full"
      style={{ backgroundColor: props.track }}
    >
      <AppIcon
        name={props.playing ? "pause.fill" : "play.fill"}
        size={12}
        tintColor={props.fore}
      />
    </Pressable>
  );
}

function Waveform({ progress, fore, track }: { progress: number; fore: string; track: string }) {
  return (
    <View className="h-6 flex-row items-center gap-[2px]">
      {waveformBars(progress, 20).map((bar, index) => (
        <View
          key={index}
          className="w-[2.5px] shrink-0 rounded-full"
          style={{ height: bar.height, backgroundColor: bar.played ? fore : track }}
        />
      ))}
    </View>
  );
}
