import { Pressable, Text, TextInput, View } from "react-native";
import { composerCounter, composerHasText } from "../utils/composer";
import { colors } from "../utils/theme";
import type { Props, SendButtonProps } from "../types/components/Composer";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

export function Composer(props: Props) {
  return (
    <View className="mt-3 gap-1">
      <View className="flex-row items-end gap-2">
        {props.leading}
        <ComposerPill {...props} />
      </View>
      <ComposerFooter {...props} />
    </View>
  );
}

function ComposerPill({ value, valid, placeholder, onChange, onSend }: Props) {
  return (
    <SquircleView
      radius={22}
      fill={colors.canvas}
      className="min-h-11 flex-1 flex-row items-end py-1 pr-1 pl-4"
    >
      <TextInput {...inputProps(value, placeholder, onChange)} />
      {composerHasText(value) ? <SendButton disabled={!valid} onPress={onSend} /> : null}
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
  return (
    <Pressable {...sendProps(disabled, onPress)}>
      <AppIcon name="arrow.up" size={18} tintColor={colors.surface} />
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
