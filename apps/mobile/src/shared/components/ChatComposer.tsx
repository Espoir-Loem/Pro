import { Pressable, Text, TextInput, View } from "react-native";
import { useChatComposer } from "../hooks/useChatComposer";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { composerHasText } from "../utils/composer";
import { colors } from "../utils/theme";
import type {
  ChatActionProps,
  ChatComposerProps,
  ChatPillProps,
  PillButtonProps,
} from "../types/components/Conversation";
import { AppIcon } from "./AppIcon";
import { ChatAttachMenu } from "./ChatAttachMenu";
import { SquircleView } from "./SquircleView";
import { MicButton, VoiceRecordingBar } from "./VoiceRecordingBar";

/** Field of the conversation, as in WhatsApp: paperclip, text, camera, then microphone or send. */
export function ChatComposer({ conversationId, social }: ChatComposerProps) {
  const chat = useChatComposer(conversationId, social);
  const recorder = useVoiceRecorder();
  const notice = recorder.notice || chat.notice;
  return (
    <View className="px-2 pt-1.5 pb-1">
      {chat.menuOpen ? <ChatAttachMenu onPick={chat.attach} /> : null}
      {notice ? <Text className="px-3 pb-1 text-sm font-semibold text-warm">{notice}</Text> : null}
      <View className="flex-row items-end gap-1.5">
        {recorder.recording ? (
          <VoiceRecordingBar recorder={recorder} onSend={chat.sendVoice} />
        ) : (
          <ChatPill chat={chat} />
        )}
        {recorder.recording ? null : <ChatAction chat={chat} recorder={recorder} />}
      </View>
    </View>
  );
}

function ChatPill({ chat }: ChatPillProps) {
  return (
    <SquircleView
      radius={22}
      fill={colors.surface}
      className="min-h-11 flex-1 flex-row items-end px-1 py-1"
    >
      <PillButton label="Joindre un fichier" icon="paperclip" onPress={chat.toggleMenu} />
      <TextInput
        value={chat.text}
        onChangeText={chat.change}
        placeholder="Message"
        placeholderTextColor={colors.muted}
        accessibilityLabel="Message"
        multiline
        className="max-h-[120px] min-h-9 flex-1 px-1 py-2 text-base text-ink"
      />
      <PillButton label="Prendre une photo" icon="camera" onPress={() => chat.attach("camera")} />
    </SquircleView>
  );
}

function PillButton({ label, icon, onPress }: PillButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="h-9 w-9 items-center justify-center"
    >
      <AppIcon name={icon} size={22} tintColor={colors.muted} />
    </Pressable>
  );
}

function ChatAction({ chat, recorder }: ChatActionProps) {
  if (!composerHasText(chat.text)) return <MicButton onPress={recorder.start} size={44} />;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Envoyer"
      onPress={chat.sendText}
      className="h-11 w-11 items-center justify-center rounded-full bg-accent"
    >
      <AppIcon name="arrow.up" size={20} tintColor={colors.surface} />
    </Pressable>
  );
}
