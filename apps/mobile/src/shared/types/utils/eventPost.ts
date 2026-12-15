export type EventCheck =
  | { ok: true; startsAt: string }
  | { ok: false; reason: "title" | "trade" | "place" | "start" | "past" };
