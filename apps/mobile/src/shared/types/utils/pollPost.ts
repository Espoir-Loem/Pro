export type PollDuration = { days: number; label: string };

export type PollCheck =
  | { ok: true; question: string; options: string[] }
  | { ok: false; reason: "question" | "options" | "duplicate" | "too_long" };
