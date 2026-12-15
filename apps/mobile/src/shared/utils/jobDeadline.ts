import type { DeadlineOption, DeadlineTone } from "../types/utils/jobDeadline";

const months = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
];
const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/;
const dayMs = 86_400_000;
const urgentDays = 3;
const countdownDays = 14;

/** Application windows offered when publishing an offer. */
export const deadlineOptions: DeadlineOption[] = [
  { days: 7, label: "1 semaine" },
  { days: 14, label: "2 semaines" },
  { days: 30, label: "1 mois" },
];

/** Local calendar date of a deadline, or null when the value is not YYYY-MM-DD. */
export function parseDeadline(value: string): Date | null {
  const match = isoDate.exec(value);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.getDate() === Number(match[3]) ? date : null;
}

/** Deadline in YYYY-MM-DD, a number of days after today. */
export function deadlineFromDays(days: number, now: Date): string {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function daysLeft(deadline: Date, now: Date): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((deadline.getTime() - today.getTime()) / dayMs);
}

/** Time left before applications close, as shown on the offer card. */
export function deadlineLabel(value: string, now: Date): string {
  const deadline = parseDeadline(value);
  if (!deadline) return "";
  return countdown(daysLeft(deadline, now), deadline);
}

function countdown(days: number, deadline: Date): string {
  if (days < 0) return "Candidatures closes";
  if (days === 0) return "Clôture aujourd'hui";
  if (days === 1) return "Clôture demain";
  if (days <= countdownDays) return `Clôture dans ${days} jours`;
  return `Jusqu'au ${deadline.getDate()} ${months[deadline.getMonth()]}`;
}

/** Urgency of the deadline: closed once past, urgent within three days. */
export function deadlineTone(value: string, now: Date): DeadlineTone {
  const deadline = parseDeadline(value);
  const days = deadline ? daysLeft(deadline, now) : -1;
  if (days < 0) return "closed";
  return days <= urgentDays ? "urgent" : "open";
}

/** Full deadline date, for the offer detail and the recap. */
export function deadlineDate(value: string): string {
  const deadline = parseDeadline(value);
  if (!deadline) return "";
  return `${deadline.getDate()} ${months[deadline.getMonth()]} ${deadline.getFullYear()}`;
}
