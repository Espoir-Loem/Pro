import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "../utils/theme";
import type { ChatHeaderProps } from "../types/components/Conversation";
import { AppIcon } from "./AppIcon";
import { Avatar } from "./Avatar";

/** Top of the conversation: back, photo, name and trade of the person. */
export function ChatHeader({ conversation }: ChatHeaderProps) {
  const router = useRouter();
  const back = () => (router.canGoBack() ? router.back() : router.replace("/chat"));
  return (
    <View className="flex-row items-center gap-2 border-b border-line bg-surface px-2 py-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retour"
        onPress={back}
        className="h-10 w-10 items-center justify-center"
      >
        <AppIcon name="chevron.left" size={26} tintColor={colors.ink} />
      </Pressable>
      <Avatar seed={conversation.name} size={40} />
      <View className="flex-1">
        <Text numberOfLines={1} className="text-base font-bold text-ink">
          {conversation.name}
        </Text>
        <Text numberOfLines={1} className="text-sm text-muted">
          {conversation.trade}
        </Text>
      </View>
    </View>
  );
}
