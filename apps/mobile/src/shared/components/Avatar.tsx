import { Text, View } from "react-native";
import { squircle } from "../utils/squircle";

type Props = {
  initials: string;
  size?: number;
  tone?: "cool" | "warm";
};

export function Avatar({ initials, size = 40, tone = "cool" }: Props) {
  const skin = tone === "warm" ? "bg-warm-soft" : "bg-accent-soft";
  const box = [{ width: size, height: size }, squircle];
  return (
    <View className={`items-center justify-center rounded-full ${skin}`} style={box}>
      <AvatarText initials={initials} size={size} />
    </View>
  );
}

function AvatarText({ initials, size }: { initials: string; size: number }) {
  return (
    <Text className="font-bold" style={{ color: "#0A4337", fontSize: size * 0.34 }}>
      {initials}
    </Text>
  );
}
