import { Pressable, Text, TextInput, View } from "react-native";
import { colors } from "../utils/theme";
import type { Props } from "../types/components/Composer";

export function Composer({ value, notice, limit, valid, placeholder, onChange, onSend }: Props) {
  return (
    <View className="mt-3 gap-1">
      <TextInput {...inputProps(value, placeholder, onChange)} />
      <View className="flex-row items-center justify-between">
        <Text className="text-[11px] text-muted">
          {value.trim().length}/{limit} caractères
        </Text>
        <SendButton disabled={!valid} onPress={onSend} />
      </View>
      <Notice message={notice} />
    </View>
  );
}

function inputProps(value: string, placeholder: string, onChange: (value: string) => void) {
  return {
    value,
    onChangeText: onChange,
    placeholder,
    placeholderTextColor: colors.muted,
    multiline: true,
    textAlignVertical: "top" as const,
    className: "max-h-[90px] rounded-[12px] border border-line bg-surface p-2 text-[13px] text-ink",
  };
}

function SendButton({ disabled, onPress }: { disabled: boolean; onPress: () => void }) {
  return (
    <Pressable {...sendProps(disabled, onPress)}>
      <Text className="text-[12px] font-bold text-surface">Envoyer</Text>
    </Pressable>
  );
}

function sendProps(disabled: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityState: { disabled },
    disabled,
    onPress,
    className: `min-h-[44px] justify-center rounded-full bg-accent px-3 py-[6px] ${disabled ? "opacity-40" : ""}`,
  };
}

function Notice({ message }: { message: string }) {
  if (message.length === 0) return null;
  return <Text className="text-[12px] font-semibold text-accent-ink">{message}</Text>;
}
