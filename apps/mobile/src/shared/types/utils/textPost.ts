export type TextCheck =
  { ok: true; body: string } | { ok: false; reason: "empty" | "too_long"; length: number };

export type TextCounter = { length: number; limit: number; over: boolean };
