import type { Event, EventInput } from "../index";

export type SetEvents = (update: (current: Event[]) => Event[]) => void;

export type EventsState = { events: Event[]; publishEvent: (input: EventInput) => boolean };
