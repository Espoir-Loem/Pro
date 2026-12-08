import { Text } from "react-native";

export function FieldLabel({ label }: { label: string }) {
  return (
    <Text className="text-[11px] font-extrabold tracking-[0.6px] text-muted uppercase">
      {label}
    </Text>
  );
}
