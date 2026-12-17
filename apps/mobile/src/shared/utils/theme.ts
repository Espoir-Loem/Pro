import { withAlpha } from "./color";

export const colors = {
  canvas: "#FFFFFF",
  surface: "#FFFFFF",
  ink: "#171A1F",
  muted: "#5F646D",
  line: "#DDDDDD",
  accent: "#171A1F",
  accentSoft: "#E2EFE9",
  accentInk: "#171A1F",
  warm: "#B4552D",
  warmSoft: "#F3E4DB",
  skySoft: "#E4EDF6",
  sandSoft: "#F5EEDB",
  lilacSoft: "#ECE8F5",
  play: "#F6F4EE",
  record: "#E5484D",
  backdrop: "#DCD8CE",
};

export const scrim = {
  photo: ["rgba(0,0,0,0.18)", "rgba(0,0,0,0)", "rgba(0,0,0,0.78)"],
  feed: ["rgba(0,0,0,0)", "rgba(0,0,0,0.55)", "rgba(0,0,0,0.85)"],
  dark: ["rgba(0,0,0,0.1)", "rgba(0,0,0,0)"],
  light: [withAlpha(colors.canvas, 0.95), withAlpha(colors.canvas, 0)],
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
};
