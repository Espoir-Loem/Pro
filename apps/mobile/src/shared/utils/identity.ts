export function nextId(prefix: string, existing: readonly string[]): string {
  const top = existing.reduce((max, id) => Math.max(max, suffixNumber(prefix, id)), 0);
  return prefix + "-" + (top + 1);
}

function suffixNumber(prefix: string, id: string): number {
  if (!id.startsWith(prefix + "-")) return 0;
  const value = Number(id.slice(prefix.length + 1));
  return Number.isInteger(value) && value > 0 ? value : 0;
}
