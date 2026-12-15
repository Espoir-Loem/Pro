import { Text, TextInput, View } from "react-native";
import { colors } from "../utils/theme";
import type { AddTextFieldProps } from "../types/components/AddFlow";
import { FieldLabel } from "./FieldLabel";
import { SquircleView } from "./SquircleView";

const lineClass = "px-4 py-3.5 text-base text-ink";
const areaClass = `${lineClass} min-h-[160px]`;

export function AddTextField(props: AddTextFieldProps) {
  return (
    <View className="gap-1.5">
      <FieldLabel label={props.label} />
      <SquircleView radius={14} fill={colors.surface} stroke={colors.line}>
        <TextInput {...inputProps(props)} />
      </SquircleView>
      {props.counter ? <Text className="self-end text-sm text-muted">{props.counter}</Text> : null}
    </View>
  );
}

function inputProps({ value, placeholder, onChange, multiline, numeric }: AddTextFieldProps) {
  return {
    value,
    onChangeText: onChange,
    placeholder,
    placeholderTextColor: colors.muted,
    multiline,
    keyboardType: numeric ? ("number-pad" as const) : ("default" as const),
    textAlignVertical: multiline ? ("top" as const) : ("center" as const),
    className: multiline ? areaClass : lineClass,
  };
}
