import type { Event, EventInput } from "../types";
import type { EventCheck } from "../types/utils/eventPost";

export const eventTitleMin = 3;
export const eventTitleLimit = 80;

const dayPattern = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
const timePattern = /^(\d{1,2}):(\d{2})$/;
const pad = (value: number) => String(value).padStart(2, "0");

function calendarDay(raw: string): [number, number, number] | null {
  const match = dayPattern.exec(raw.trim());
  if (!match) return null;
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? [year, month, day] : null;
}

function clockTime(raw: string): [number, number] | null {
  const match = timePattern.exec(raw.trim());
  if (!match) return null;
  const [hours, minutes] = [Number(match[1]), Number(match[2])];
  return hours < 24 && minutes < 60 ? [hours, minutes] : null;
}

/** Local start of an event as YYYY-MM-DDTHH:MM:00, or null when the date or time is invalid. */
export function eventStart(date: string, time: string): string | null {
  const day = calendarDay(date);
  const clock = clockTime(time);
  if (!day || !clock) return null;
  return `${day[0]}-${pad(day[1])}-${pad(day[2])}T${pad(clock[0])}:${pad(clock[1])}:00`;
}

function titleOk(raw: string): boolean {
  const length = raw.trim().length;
  return length >= eventTitleMin && length <= eventTitleLimit;
}

function fieldReason(input: EventInput): EventCheck | null {
  if (!titleOk(input.title)) return { ok: false, reason: "title" };
  if (!input.trade.trim()) return { ok: false, reason: "trade" };
  if (!input.place.trim()) return { ok: false, reason: "place" };
  return null;
}

/** Whether an event can be published: named, placed and starting in the future. */
export function checkEventInput(input: EventInput, now: Date): EventCheck {
  const refused = fieldReason(input);
  if (refused) return refused;
  const startsAt = eventStart(input.date, input.time);
  if (!startsAt) return { ok: false, reason: "start" };
  if (new Date(startsAt).getTime() <= now.getTime()) return { ok: false, reason: "past" };
  return { ok: true, startsAt };
}

function trimmedFields(input: EventInput) {
  return { title: input.title.trim(), trade: input.trade.trim(), place: input.place.trim() };
}

/** Event as listed in the Event tab, with no attendee yet. */
export function makeEvent(input: EventInput, startsAt: string, host: string, id: string): Event {
  return { id, host, startsAt, ...trimmedFields(input), cover: input.cover, attendees: 0 };
}
