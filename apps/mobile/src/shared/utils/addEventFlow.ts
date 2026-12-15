import { deadlineDate } from "./jobDeadline";
import { checkEventInput, eventStart, eventTitleLimit, eventTitleMin } from "./eventPost";
import type { EventInput } from "../types";
import type { AddStep, EventStepKey, RecapBuilder, StepCheck } from "../types/utils/addFlow";

/** Steps of the event flow. */
export const eventSteps: AddStep[] = [
  { key: "eventInfo", title: "L'événement", hint: "Le nom et le métier concerné." },
  { key: "eventWhen", title: "Date, heure et lieu", hint: "Où et quand se retrouver." },
  { key: "eventCover", title: "Photo de couverture", hint: "Elle s'affiche dans l'onglet Event." },
];

function titleReady(raw: string): boolean {
  const length = raw.trim().length;
  return length >= eventTitleMin && length <= eventTitleLimit;
}

/** Checks of the event steps; the date must still be ahead. */
export const eventChecks: Record<EventStepKey, StepCheck> = {
  eventInfo: ({ event }) => titleReady(event.title) && event.trade.trim().length > 0,
  eventWhen: ({ event }) => checkEventInput(event, new Date()).ok,
  eventCover: () => true,
};

/** Date and time of the event as read in the recap: "20 déc. 2026 à 18h30". */
export function eventWhenLabel(event: EventInput): string {
  const start = eventStart(event.date, event.time);
  if (!start) return "";
  return `${deadlineDate(start.slice(0, 10))} à ${start.slice(11, 13)}h${start.slice(14, 16)}`;
}

/** Recap lines of the event flow. */
export const eventRecap: RecapBuilder = ({ event }) => [
  { label: "Titre", value: event.title.trim(), step: 0 },
  { label: "Métier", value: event.trade.trim(), step: 0 },
  { label: "Date", value: eventWhenLabel(event), step: 1 },
  { label: "Lieu", value: event.place.trim(), step: 1 },
  { label: "Couverture", value: "Photo choisie", step: 2 },
];
