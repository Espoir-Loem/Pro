import Animated from "react-native-reanimated";
import { Pressable, Text, TextInput, View } from "react-native";
import { composerCounter, composerHasText } from "../utils/composer";
import { colors } from "../utils/theme";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { usePressFeedback } from "../hooks/usePressFeedback";
import type {
  ComposerFrameProps,
  ComposerPillProps,
  Props,
  SendButtonProps,
  VoiceComposerProps,
} from "../types/components/Composer";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";
import { MicButton, VoiceRecordingBar } from "./VoiceRecordingBar";

/** Text field with its send button; with onVoice, a microphone records a voice note instead. */
export function Composer(props: Props) {
  if (props.onVoice !== undefined) return <VoiceComposer {...props} onVoice={props.onVoice} />;
  return <ComposerFrame {...props} pill={<ComposerPill {...props} />} />;
}

function VoiceComposer(props: VoiceComposerProps) {
  const recorder = useVoiceRecorder();
  const notice = recorder.notice || props.notice;
  const mic = <MicButton onPress={recorder.start} />;
  const pill = recorder.recording ? (
    <VoiceRecordingBar recorder={recorder} onSend={props.onVoice} />
  ) : (
    <ComposerPill {...props} idle={mic} />
  );
  return <ComposerFrame {...props} notice={notice} pill={pill} />;
}

function ComposerFrame(props: ComposerFrameProps) {
  return (
    <View className="mt-3 gap-1">
      <View className="flex-row items-end gap-2">
        {props.leading}
        {props.pill}
      </View>
      <ComposerFooter {...props} />
    </View>
  );
}

function ComposerPill({ value, valid, placeholder, onChange, onSend, idle }: ComposerPillProps) {
  return (
    <SquircleView
      radius={22}
      fill={colors.canvas}
      className="min-h-11 flex-1 flex-row items-end py-1 pr-1 pl-4"
    >
      <TextInput {...inputProps(value, placeholder, onChange)} />
      {composerHasText(value) ? <SendButton disabled={!valid} onPress={onSend} /> : (idle ?? null)}
    </SquircleView>
  );
}

function inputProps(value: string, placeholder: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder,
    placeholderTextColor: colors.muted,
    accessibilityLabel: placeholder,
    multiline: true,
    textAlignVertical: "center" as const,
    className: "max-h-[90px] min-h-9 flex-1 py-2 text-base text-ink",
  };
}

function SendButton({ disabled, onPress }: SendButtonProps) {
  const { onPressIn, onPressOut, style } = usePressFeedback();
  return (
    <Pressable
      {...sendProps(disabled, onPress)}
      onPressIn={disabled ? undefined : onPressIn}
      onPressOut={disabled ? undefined : onPressOut}
    >
      <Animated.View style={[style, disabled ? { opacity: 0.4 } : {}]}>
        <AppIcon name="arrow.up" size={18} tintColor={colors.surface} />
      </Animated.View>
    </Pressable>
  );
}

function sendProps(disabled: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Envoyer",
    accessibilityState: { disabled },
    disabled,
    onPress,
    hitSlop: 10,
    className: `h-9 w-9 items-center justify-center rounded-full bg-accent ${disabled ? "opacity-40" : ""}`,
  };
}

function ComposerFooter({ value, limit, notice }: Props) {
  const counter = composerCounter(value.trim().length, limit);
  return (
    <View className="flex-row justify-between px-4">
      <Notice message={notice} />
      {counter === null ? null : <Text className="text-sm text-muted">{counter}</Text>}
    </View>
  );
}

function Notice({ message }: { message: string }) {
  if (message.length === 0) return <View />;
  return <Text className="flex-1 text-sm font-semibold text-accent-ink">{message}</Text>;
}
