import type { Event } from "../types";
import type { EventDateParts } from "../types/utils/eventCard";
import { cardTint } from "./cardLook";

const months = [
  "JANV",
  "FÉVR",
  "MARS",
  "AVR",
  "MAI",
  "JUIN",
  "JUIL",
  "AOÛT",
  "SEPT",
  "OCT",
  "NOV",
  "DÉC",
];
const weekdays = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const emptyParts: EventDateParts = { day: "", month: "", weekday: "", time: "" };

/** Day, short month, weekday and time of an event, read in local time. */
export function eventDateParts(value: string): EventDateParts {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return emptyParts;
  return {
    day: String(date.getDate()),
    month: months[date.getMonth()] ?? "",
    weekday: weekdays[date.getDay()] ?? "",
    time: `${date.getHours()}h${String(date.getMinutes()).padStart(2, "0")}`,
  };
}

/** Stable tint of an event card. */
export function eventTint(id: string): string {
  return cardTint(id);
}

/** Day, month and time of the panel chip. */
export function dateChipLabel(parts: EventDateParts): string {
  return `${parts.day} ${parts.month} | ${parts.time}`;
}

/** Seeds of the stacked attendee avatars, at most three, one per real participant. */
export function attendeeSeeds(
  event: Pick<Event, "id" | "host" | "place">,
  count: number,
): string[] {
  return [event.host, event.place, event.id].slice(0, Math.min(count, 3));
}

/** Text handed to the system share sheet for an event. */
export function shareMessage(event: Pick<Event, "title" | "place" | "startsAt">): string {
  return `${event.title} · ${event.place} · ${dateChipLabel(eventDateParts(event.startsAt))}`;
}

/** Share of the viewport an event card covers at least. */
export const cardViewportShare = 0.6;

/** Minimum height of an event card, from the viewport height. */
export function cardMinHeight(viewportHeight: number): number {
  return Math.round(viewportHeight * cardViewportShare);
}
