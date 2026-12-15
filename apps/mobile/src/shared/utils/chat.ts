import type { ChatMessage, Conversation, MessageCheck } from "../types";
import type { AttachmentDraft, ChatAttachment } from "../types/utils/chatAttachment";
import { nextId } from "./identity";

export const messageLimit = 2000;

export function checkMessage(raw: string): MessageCheck {
  const body = raw.trim();
  if (body.length === 0) return { ok: false, reason: "empty" };
  if (body.length > messageLimit) return { ok: false, reason: "too_long" };
  return { ok: true, body };
}

export function makeMessage(
  body: string,
  conversationId: string,
  meta: { id: string; sentAt: string },
): ChatMessage {
  return { ...meta, conversationId, author: "me", body };
}

export function messagesFor(messages: ChatMessage[], conversationId: string): ChatMessage[] {
  return messages.filter((message) => message.conversationId === conversationId);
}

export function updateConversation(
  conversations: Conversation[],
  id: string,
  patch: Partial<Conversation>,
): Conversation[] {
  return conversations.map((conversation) =>
    conversation.id === id ? { ...conversation, ...patch } : conversation,
  );
}

export function clockLabel(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return hours + ":" + minutes;
}

/** One message per attachment, each with its own id, sent at the same time. */
export function attachmentMessages(
  attachments: readonly ChatAttachment[],
  draft: AttachmentDraft,
): ChatMessage[] {
  const ids = [...draft.ids];
  return attachments.map((attachment) => attachmentMessage(attachment, draft, ids));
}

function attachmentMessage(attachment: ChatAttachment, draft: AttachmentDraft, ids: string[]) {
  const meta = { id: nextId("m", ids), sentAt: draft.sentAt };
  ids.push(meta.id);
  return { ...makeMessage("", draft.conversationId, meta), attachment };
}
