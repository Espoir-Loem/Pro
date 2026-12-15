import type { LayoutSize } from "../types/hooks/useLayoutSize";
import type { Glow, GlowBlob } from "../types/utils/glow";
import { shade } from "./color";

/** Lightness and saturation shifts of the blobs, all from the card's own tint. */
const glowShades = [
  [-16, 35],
  [6, 10],
  [-9, 45],
  [-4, 25],
] as const;

function seedHash(seed: string): number {
  return [...seed].reduce((h, char) => Math.imul(h ^ char.charCodeAt(0), 16777619), 2166136261);
}

function mix(state: number): number {
  let t = Math.imul(state ^ (state >>> 15), 1 | state);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Repeatable random numbers in [0, 1) drawn from a text seed. */
export function seededRandom(seed: string): () => number {
  let state = seedHash(seed);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    return mix(state);
  };
}

function blobOf(random: () => number, color: string): GlowBlob {
  return {
    cx: random(),
    cy: random(),
    rx: 0.45 + random() * 0.45,
    ry: 0.35 + random() * 0.4,
    color,
  };
}

/** Radial blobs in shades of one tint, placed at random but stable for a seed. */
export function glowOf(tint: string, seed: string): Glow {
  const random = seededRandom(seed);
  return { blobs: glowShades.map(([light, sat]) => blobOf(random, shade(tint, light, sat))) };
}

/** Id usable in an SVG url(#...) reference. */
export function svgId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, "");
}

/** Blob position and radii in pixels for a measured box. */
export function blobFrame(blob: GlowBlob, { width, height }: LayoutSize) {
  return { cx: blob.cx * width, cy: blob.cy * height, rx: blob.rx * width, ry: blob.ry * height };
}
