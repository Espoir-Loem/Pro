import type { Rgb } from "../types/utils/color";

export function withAlpha(hex: string, alpha: number): string {
  const [red, green, blue] = channels(hex);
  return `rgba(${red},${green},${blue},${alpha})`;
}

function channels(hex: string): Rgb {
  const value = hex.replace("#", "");
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return [red, green, blue];
}

const percent = (value: number) => Math.min(100, Math.max(0, value));

/** Same hue, with lightness and saturation moved by percentage points. */
export function shade(hex: string, lightness: number, saturation: number): string {
  const [hue, sat, light] = toHsl(channels(hex));
  return toHex(fromHsl(hue, percent(sat + saturation), percent(light + lightness)));
}

function toHsl(rgb: Rgb): Rgb {
  const [red, green, blue] = rgb.map((value) => value / 255) as Rgb;
  const max = Math.max(red, green, blue);
  const delta = max - Math.min(red, green, blue);
  const light = max - delta / 2;
  if (delta === 0) return [0, 0, light * 100];
  const sat = delta / (1 - Math.abs(2 * light - 1));
  return [hueOf([red, green, blue], max, delta), sat * 100, light * 100];
}

function hueOf([red, green, blue]: Rgb, max: number, delta: number): number {
  if (max === red) return (60 * ((green - blue) / delta) + 360) % 360;
  if (max === green) return 60 * ((blue - red) / delta + 2);
  return 60 * ((red - green) / delta + 4);
}

function fromHsl(hue: number, sat: number, light: number): Rgb {
  const l = light / 100;
  const a = (sat / 100) * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + hue / 30) % 12;
    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
  };
  return [channel(0), channel(8), channel(4)];
}

function toHex(rgb: Rgb): string {
  return `#${rgb.map((value) => value.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}
