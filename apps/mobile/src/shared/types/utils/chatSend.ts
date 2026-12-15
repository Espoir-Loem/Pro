import type { SocialState } from "../hooks/useSocial";

export type ChatSendDraft = {
  conversationId: string;
  text: string;
  social: Pick<SocialState, "sendMessage" | "sendAttachments">;
  setText: (value: string) => void;
  setNotice: (value: string) => void;
};
