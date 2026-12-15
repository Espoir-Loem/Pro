import { useState } from "react";
import { chatPicker } from "../utils/chatPicker";
import { sendChatText, sendChatVoice } from "../utils/chatSend";
import type { ChatComposerModel } from "../types/hooks/useChatComposer";
import type { SocialState } from "../types/hooks/useSocial";
import type { ChatSendDraft } from "../types/utils/chatSend";
import type { AttachChoice } from "../types/utils/conversation";

/** State of the WhatsApp-like composer: text, paperclip menu, voice note, attachments. */
export function useChatComposer(conversationId: string, social: SocialState): ChatComposerModel {
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const draft = { conversationId, text, social, setText, setNotice };
  const change = (value: string) => retype(draft, value);
  const toggleMenu = () => setMenuOpen((open) => !open);
  const attach = (key: AttachChoice["key"]) => pick(draft, key, setMenuOpen);
  return { text, notice, menuOpen, change, toggleMenu, attach, ...senders(draft) };
}

function senders(draft: ChatSendDraft) {
  return {
    sendText: () => sendChatText(draft),
    sendVoice: (note: Parameters<typeof sendChatVoice>[1]) => sendChatVoice(draft, note),
  };
}

function retype(draft: ChatSendDraft, value: string) {
  draft.setText(value);
  draft.setNotice("");
}

function pick(
  draft: ChatSendDraft,
  key: AttachChoice["key"],
  setMenuOpen: (open: boolean) => void,
) {
  setMenuOpen(false);
  void chatPicker(key)().then((list) => draft.social.sendAttachments(draft.conversationId, list));
}
