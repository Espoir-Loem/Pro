import { Pressable, Text, View } from "react-native";
import { attachChoices } from "../utils/conversation";
import { colors } from "../utils/theme";
import type {
  AttachChoiceButtonProps,
  ChatAttachMenuProps,
} from "../types/components/Conversation";
import { AppIcon } from "./AppIcon";
import { SquircleView } from "./SquircleView";

/** What the paperclip opens above the field: documents, gallery, camera. */
export function ChatAttachMenu({ onPick }: ChatAttachMenuProps) {
  return (
    <SquircleView
      radius={18}
      fill={colors.surface}
      stroke={colors.line}
      className="mb-2 flex-row justify-around px-2 py-4"
    >
      {attachChoices.map((choice) => (
        <AttachChoiceButton key={choice.key} choice={choice} onPick={onPick} />
      ))}
    </SquircleView>
  );
}

function AttachChoiceButton({ choice, onPick }: AttachChoiceButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={choice.label}
      onPress={() => onPick(choice.key)}
      hitSlop={10}
      className="items-center gap-1.5"
    >
      <View
        className="items-center justify-center rounded-full"
        style={{ backgroundColor: choice.tint, width: 52, height: 52 }}
      >
        <AppIcon name={choice.icon} size={24} tintColor={colors.surface} />
      </View>
      <Text className="text-sm text-ink">{choice.label}</Text>
    </Pressable>
  );
}
