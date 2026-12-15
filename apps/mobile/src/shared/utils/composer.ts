const counterThreshold = 20;

/** Remaining characters, shown only once the text gets close to the limit. */
export function composerCounter(length: number, limit: number): string | null {
  const remaining = limit - length;
  if (remaining > counterThreshold) return null;
  return String(remaining);
}

/** Whether the draft holds visible text, which reveals the send button. */
export function composerHasText(value: string): boolean {
  return value.trim().length > 0;
}
