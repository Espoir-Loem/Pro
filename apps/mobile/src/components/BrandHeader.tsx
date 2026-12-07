import { Text, View } from "react-native";
import tw from "../tw";
import { Avatar } from "./Avatar";

export function BrandHeader({ city }: { city: string }) {
  return (
    <View style={tw`flex-row items-center justify-between pt-3 pb-2`}>
      <BrandBlock city={city} />
      <Avatar initials="EM" size={38} tone="warm" />
    </View>
  );
}

function BrandBlock({ city }: { city: string }) {
  return (
    <View>
      <Text style={tw`text-ink text-[28px] font-extrabold tracking-tight`}>Pro</Text>
      <Text style={tw`text-muted text-[12px] mt-[1px]`}>{city}, Congo</Text>
    </View>
  );
}
