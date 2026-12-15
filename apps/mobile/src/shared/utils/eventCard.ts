import type { EventDateParts } from "../types/utils/eventCard";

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

/** Attendance line under the event, inviting the first attendee when nobody goes yet. */
export function attendeeLabel(count: number): string {
  if (count === 0) return "Soyez le premier à participer";
  return `${count} participant${count === 1 ? "" : "s"}`;
}
