import type { ChatSendDraft } from "../types/utils/chatSend";
import type { VoiceNote } from "../types/utils/voiceNote";
import { messageLimit } from "./chat";

/** Sends the typed text, then empties the field; a refused text stays with a notice. */
export function sendChatText(draft: ChatSendDraft): void {
  if (draft.social.sendMessage(draft.conversationId, draft.text)) return draft.setText("");
  draft.setNotice(`Écrivez un message de ${messageLimit} caractères au plus.`);
}

/** Sends a recorded voice note as a message of its own. */
export function sendChatVoice(draft: ChatSendDraft, note: VoiceNote): void {
  draft.social.sendAttachments(draft.conversationId, [{ kind: "voice", ...note }]);
}
