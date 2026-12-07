import { Text, View } from "react-native";
import { squircle } from "../squircle";
import tw from "../tw";

type Props = {
  initials: string;
  size?: number;
  tone?: "cool" | "warm";
};

export function Avatar({ initials, size = 40, tone = "cool" }: Props) {
  const skin = tone === "warm" ? "bg-warm-soft" : "bg-accent-soft";
  const frame = tw`items-center justify-center rounded-full ${skin}`;
  const box = [frame, { width: size, height: size }, squircle];
  return (
    <View style={box}>
      <AvatarText initials={initials} size={size} />
    </View>
  );
}

function AvatarText({ initials, size }: { initials: string; size: number }) {
  return (
    <Text style={[tw`font-bold`, { color: "#0A4337", fontSize: size * 0.34 }]}>{initials}</Text>
  );
}
