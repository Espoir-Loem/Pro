import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { colors } from "../utils/theme";
import { formatVoiceDuration, voiceLimitReached } from "../utils/voiceNote";
import type { VoiceRecorder } from "../types/hooks/useVoice";
import type {
  BarButtonProps,
  MicButtonProps,
  VoiceRecordingBarProps,
} from "../types/components/VoiceNote";
import type { VoiceNote } from "../types/utils/voiceNote";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

/** Recording in progress: delete, red dot with the timer, send. It sends itself at two minutes. */
export function VoiceRecordingBar({ recorder, onSend }: VoiceRecordingBarProps) {
  const send = () => void finish(recorder, onSend);
  useAutoSend(recorder, onSend);
  return (
    <SquircleView
      radius={22}
      fill={colors.canvas}
      className="min-h-11 flex-1 flex-row items-center py-1 pr-1 pl-2"
    >
      <BarButton label="Supprimer la note vocale" icon="trash" onPress={recorder.cancel} />
      <View className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors.record }} />
      <Text className="ml-2 flex-1 text-base text-ink">
        {formatVoiceDuration(recorder.elapsedMs / 1000)}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Envoyer la note vocale"
        onPress={send}
        hitSlop={10}
        className="h-9 w-9 items-center justify-center rounded-full bg-accent"
      >
        <AppIcon name="arrow.up" size={18} tintColor={colors.surface} />
      </Pressable>
    </SquircleView>
  );
}

function useAutoSend(recorder: VoiceRecorder, onSend: (note: VoiceNote) => void) {
  const full = voiceLimitReached(recorder.elapsedMs);
  useEffect(() => {
    if (full) void finish(recorder, onSend);
  }, [full]);
}

function BarButton({ label, icon, onPress }: BarButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={10}
      className="h-9 w-9 items-center justify-center"
    >
      <AppIcon name={icon} size={22} tintColor={colors.muted} />
    </Pressable>
  );
}

async function finish(recorder: VoiceRecorder, onSend: (note: VoiceNote) => void) {
  const note = await recorder.finish();
  if (note !== null) onSend(note);
}

/** Microphone shown in place of the send button while nothing is typed. */
export function MicButton({ onPress, size = 36 }: MicButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Enregistrer une note vocale"
      onPress={onPress}
      hitSlop={12}
      className="items-center justify-center rounded-full bg-accent"
      style={{ width: size, height: size }}
    >
      <AppIcon name="mic.fill" size={18} tintColor={colors.surface} />
    </Pressable>
  );
}
