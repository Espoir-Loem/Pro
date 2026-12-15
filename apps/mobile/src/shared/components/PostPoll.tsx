import { Text, View } from "react-native";
import { pollFooter } from "../utils/postAttachment";
import type { PollProps } from "../types/components/PostAttachment";

export function PostPoll({ post, options }: PollProps) {
  return (
    <View className="gap-2">
      {options.map((option) => (
        <View key={option} className="rounded-full border border-ink px-4 py-2.5">
          <Text className="text-center text-base font-semibold text-ink">{option}</Text>
        </View>
      ))}
      <Text className="text-sm text-muted">{pollFooter(post, new Date())}</Text>
    </View>
  );
}
