import { Text } from "react-native";

export function FieldLabel({ label }: { label: string }) {
  return (
    <Text className="text-sm font-extrabold tracking-[0.6px] text-muted uppercase">{label}</Text>
  );
}
