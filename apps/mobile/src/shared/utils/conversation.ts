import type { ChatMessage } from "../types";
import type { AttachChoice, ChatRow } from "../types/utils/conversation";
import { clockLabel } from "./chat";

const months = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

/** Page of one conversation. */
export function conversationPath(id: string): string {
  return `/conversation/${encodeURIComponent(id)}`;
}

/** Day heading between messages, as in WhatsApp. */
export function dayLabel(value: string, now: Date = new Date()): string {
  const date = new Date(value);
  const days = Math.round((startOfDay(now) - startOfDay(date)) / 86400000);
  if (days === 0) return "Aujourd'hui";
  if (days === 1) return "Hier";
  const year = date.getFullYear() === now.getFullYear() ? "" : ` ${date.getFullYear()}`;
  return `${date.getDate()} ${months[date.getMonth()]}${year}`;
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/** Messages with a day heading each time the day changes. */
export function chatRows(messages: readonly ChatMessage[], now: Date = new Date()): ChatRow[] {
  return messages.flatMap((message, index) => {
    const row: ChatRow = { kind: "message", key: message.id, message };
    const day = dayLabel(message.sentAt, now);
    if (index > 0 && dayLabel(messages[index - 1]!.sentAt, now) === day) return [row];
    return [{ kind: "day", key: `day-${message.id}`, label: day }, row];
  });
}

/** Hour shown in the corner of a bubble. */
export function bubbleTime(value: string): string {
  return clockLabel(new Date(value));
}

/** What the paperclip offers, as in WhatsApp. */
export const attachChoices: AttachChoice[] = [
  { key: "document", label: "Document", icon: "doc.text", tint: "#7F66FF" },
  { key: "gallery", label: "Galerie", icon: "photo.on.rectangle", tint: "#007BFC" },
  { key: "camera", label: "Caméra", icon: "camera", tint: "#FF2E74" },
];
