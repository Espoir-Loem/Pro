import type { SymbolName } from "./AppIcon";
import type { ChatMessage, Conversation } from "../index";
import type { ChatComposerModel } from "../hooks/useChatComposer";
import type { SocialState } from "../hooks/useSocial";
import type { VoiceRecorder } from "../hooks/useVoice";
import type { ChatAttachment, DocumentAttachment, MediaAttachment } from "../utils/chatAttachment";
import type { AttachChoice, ChatRow } from "../utils/conversation";

export type ConversationPageProps = { conversation: Conversation; social: SocialState };

export type ChatHeaderProps = { conversation: Conversation };

export type ChatMessagesProps = { messages: ChatMessage[] };

export type ChatRowViewProps = { row: ChatRow };

export type ChatBubbleProps = { message: ChatMessage };

export type BubbleAttachmentProps = { attachment: ChatAttachment; mine: boolean };

export type MediaBubbleProps = { attachment: MediaAttachment };

export type DocumentBubbleProps = { attachment: DocumentAttachment; mine: boolean };

export type ChatComposerProps = { conversationId: string; social: SocialState };

export type ChatPillProps = { chat: ChatComposerModel };

export type ChatActionProps = { chat: ChatComposerModel; recorder: VoiceRecorder };

export type ChatAttachMenuProps = { onPick: (key: AttachChoice["key"]) => void };

export type AttachChoiceButtonProps = {
  choice: AttachChoice;
  onPick: (key: AttachChoice["key"]) => void;
};

export type PillButtonProps = { label: string; icon: SymbolName; onPress: () => void };
