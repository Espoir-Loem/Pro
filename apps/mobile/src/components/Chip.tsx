import { Pressable, Text } from "react-native";
import tw from "../tw";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function Chip({ label, active = false, onPress }: Props) {
  const frame = active ? tw`bg-accent border-accent` : tw`bg-surface border-line`;
  const text = active ? tw`text-surface` : tw`text-muted`;
  return (
    <Pressable onPress={onPress} style={[tw`rounded-full border px-3 py-[7px]`, frame]}>
      <Text style={[tw`text-[12px] font-semibold`, text]}>{label}</Text>
    </Pressable>
  );
}
