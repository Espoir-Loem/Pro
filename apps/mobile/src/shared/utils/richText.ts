import type { RichTextSegment } from "../types";

const tokenPattern = /(\*\*[^*]+\*\*|`[^`]+`|_[^_]+_)/g;

export function parseRichText(value: string): RichTextSegment[] {
  const segments: RichTextSegment[] = [];
  let index = 0;
  for (const match of value.matchAll(tokenPattern)) {
    index = appendMatch(segments, value, index, match);
  }
  if (index < value.length) segments.push(...plainBefore(value, index, value.length));
  return segments;
}

function appendMatch(
  segments: RichTextSegment[],
  value: string,
  index: number,
  match: RegExpMatchArray,
): number {
  const start = match.index ?? index;
  segments.push(...plainBefore(value, index, start), segmentOf(match[0] ?? ""));
  return start + (match[0] ?? "").length;
}

function plainBefore(value: string, start: number, end: number): RichTextSegment[] {
  const text = value.slice(start, end);
  return text.length > 0 ? [{ text, style: "plain" }] : [];
}

function segmentOf(token: string): RichTextSegment {
  if (token.startsWith("**")) return { text: token.slice(2, -2), style: "bold" };
  if (token.startsWith("`")) return { text: token.slice(1, -1), style: "code" };
  return { text: token.slice(1, -1), style: "italic" };
}
