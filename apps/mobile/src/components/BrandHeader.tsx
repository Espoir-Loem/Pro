import { Pressable, Text, View } from "react-native";
import tw from "../tw";
import { Avatar } from "./Avatar";

type Props = {
  onProfile: () => void;
  profileActive: boolean;
};

export function BrandHeader({ onProfile, profileActive }: Props) {
  return (
    <View
      style={tw`flex-row items-center justify-between border-b border-line bg-surface px-4 pt-3 pb-2`}
    >
      <Text style={tw`text-ink text-[24px] font-extrabold tracking-tight`}>Pro</Text>
      <ProfileButton active={profileActive} onPress={onProfile} />
    </View>
  );
}

function ProfileButton({ active, onPress }: { active: boolean; onPress: () => void }) {
  return (
    <Pressable {...profileProps(active, onPress)}>
      <Avatar initials="EM" size={36} tone="warm" />
    </Pressable>
  );
}

function profileProps(active: boolean, onPress: () => void) {
  return {
    accessibilityRole: "button" as const,
    accessibilityLabel: "Profile",
    accessibilityState: { selected: active },
    "aria-selected": active,
    onPress,
    style: tw`min-h-[44px] min-w-[44px] items-center justify-center`,
  };
}
