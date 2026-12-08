import type { ChatMessage, Conversation } from "../index";

export type Props = {
  conversation: Conversation | null;
  messages: ChatMessage[];
  onSend: (body: string) => boolean;
  onClose: () => void;
};
