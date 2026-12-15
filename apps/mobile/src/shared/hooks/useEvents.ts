import { useCallback, useState } from "react";
import { events as seedEvents } from "../data";
import { checkEventInput, makeEvent } from "../utils/eventPost";
import { nextId } from "../utils/identity";
import type { Event, EventInput } from "../types";
import type { EventsState, SetEvents } from "../types/hooks/useEvents";

/** Events of the Event tab, with the ones published from the add sheet in date order. */
export function useEvents(host: string): EventsState {
  const [events, setEvents] = useState<Event[]>(seedEvents);
  const publishEvent = useCallback(
    (input: EventInput) => addEvent(input, host, events, setEvents),
    [host, events],
  );
  return { events, publishEvent };
}

function addEvent(input: EventInput, host: string, events: Event[], setEvents: SetEvents) {
  const check = checkEventInput(input, new Date());
  if (!check.ok) return false;
  const event = makeEvent(input, check.startsAt, host, nextId("e", eventIds(events)));
  setEvents((current) => [...current, event].sort(byStart));
  return true;
}

function byStart(first: Event, second: Event): number {
  return first.startsAt.localeCompare(second.startsAt);
}

function eventIds(events: Event[]): string[] {
  return events.map((event) => event.id);
}
