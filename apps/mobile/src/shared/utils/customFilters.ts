import type { ColorMatrix, FilterSpec } from "../types/utils/filters";
import type {
  CustomFilter,
  CustomFilterParams,
  FilterParamStep,
} from "../types/utils/customFilters";

const identity: ColorMatrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];

const luma = [0.2126, 0.7152, 0.0722];

/** Neutral starting point of a personal preset. */
export const defaultCustomParams: CustomFilterParams = {
  warmth: 0,
  contrast: 0,
  saturation: 0,
  brightness: 0,
  mono: 0,
};

/** Sliders of the filter editor, in display order. */
export const filterParamSteps: FilterParamStep[] = [
  { key: "warmth", label: "Chaleur", min: -100, max: 100, step: 5, unit: "" },
  { key: "contrast", label: "Contraste", min: -100, max: 100, step: 5, unit: "%" },
  { key: "saturation", label: "Saturation", min: -100, max: 100, step: 5, unit: "%" },
  { key: "brightness", label: "Luminosité", min: -100, max: 100, step: 5, unit: "%" },
  { key: "mono", label: "Noir et blanc", min: 0, max: 100, step: 5, unit: "%" },
];

/** Every slider value brought back inside its range. */
export function clampParams(params: CustomFilterParams): CustomFilterParams {
  const clamped = { ...params };
  for (const step of filterParamSteps) {
    clamped[step.key] = Math.min(step.max, Math.max(step.min, params[step.key]));
  }
  return clamped;
}

/** Value shown beside a slider, signed except for the mono slider which starts at zero. */
export function formatParamValue(step: FilterParamStep, value: number): string {
  const signed = value > 0 && step.key !== "mono" ? `+${value}` : `${value}`;
  return `${signed}${step.unit}`;
}

/** Stored presets read back from the phone, malformed entries dropped. */
export function parseCustomFilters(text: string | null): CustomFilter[] {
  if (text === null) return [];
  try {
    const parsed: unknown = JSON.parse(text);
    return Array.isArray(parsed) ? parsed.filter(isCustomFilter).map(normalizeFilter) : [];
  } catch {
    return [];
  }
}

function isCustomFilter(value: unknown): value is CustomFilter {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<CustomFilter>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.label === "string" &&
    isParams(candidate.params)
  );
}

function isParams(value: unknown): value is CustomFilterParams {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return filterParamSteps.every((step) => typeof record[step.key] === "number");
}

function normalizeFilter(preset: CustomFilter): CustomFilter {
  return { ...preset, params: clampParams(preset.params) };
}

const neutralSwatch = "#D9D6CE";
const warmSwatch = "#E0A46B";
const coolSwatch = "#7FA6C9";

/** Ring colour of a personal preset, from cool to warm with its temperature slider. */
export function customSwatch(params: CustomFilterParams): string {
  const warmth = clampParams(params).warmth / 100;
  return warmth >= 0
    ? mixHex(neutralSwatch, warmSwatch, warmth)
    : mixHex(neutralSwatch, coolSwatch, -warmth);
}

function mixHex(from: string, to: string, amount: number): string {
  const start = parseHex(from);
  const end = parseHex(to);
  const mixed = start.map((value, index) =>
    Math.round(value + ((end[index] ?? value) - value) * amount),
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

function parseHex(hex: string): number[] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

/** Rendering form of a personal preset, Skia matrix and CSS filter from the same sliders. */
export function specFromParams(params: CustomFilterParams): FilterSpec {
  return { matrix: customFilterMatrix(params), css: customFilterCss(params) };
}

/** Rendering form of a saved personal preset. */
export function customFilterSpec(preset: CustomFilter): FilterSpec {
  return specFromParams(preset.params);
}

/** Skia matrix of a personal preset: brightness, contrast, saturation, warmth, then mono. */
export function customFilterMatrix(params: CustomFilterParams): ColorMatrix {
  return matrixSteps(clampParams(params)).reduce(multiply, identity);
}

function matrixSteps(params: CustomFilterParams): ColorMatrix[] {
  return [
    brightnessMatrix(params),
    contrastMatrix(params),
    saturationMatrix(params),
    warmthMatrix(params),
    monoMatrix(params),
  ];
}

/** CSS filter approximating the same preset in the browser. */
export function customFilterCss(params: CustomFilterParams): string {
  const parts = cssParts(clampParams(params)).filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : "none";
}

function cssParts(params: CustomFilterParams): string[] {
  return [
    brightnessCss(params),
    contrastCss(params),
    saturationCss(params),
    warmthCss(params),
    monoCss(params),
  ];
}

function brightnessCss(params: CustomFilterParams): string {
  return params.brightness === 0 ? "" : `brightness(${1 + params.brightness / 100})`;
}

function contrastCss(params: CustomFilterParams): string {
  return params.contrast === 0 ? "" : `contrast(${1 + params.contrast / 100})`;
}

function saturationCss(params: CustomFilterParams): string {
  return params.saturation === 0 ? "" : `saturate(${1 + params.saturation / 100})`;
}

function warmthCss(params: CustomFilterParams): string {
  if (params.warmth === 0) return "";
  return params.warmth > 0
    ? `sepia(${params.warmth / 200})`
    : `hue-rotate(${params.warmth / 2}deg)`;
}

function monoCss(params: CustomFilterParams): string {
  return params.mono === 0 ? "" : `grayscale(${params.mono / 100})`;
}

function multiply(a: ColorMatrix, b: ColorMatrix): ColorMatrix {
  const out: number[] = [];
  for (let row = 0; row < 4; row += 1) out.push(...productRow(a, b, row));
  return out;
}

function productRow(a: ColorMatrix, b: ColorMatrix, row: number): number[] {
  return [0, 1, 2, 3, 4].map((col) => productCell(a, b, row, col));
}

function productCell(a: ColorMatrix, b: ColorMatrix, row: number, col: number): number {
  return col === 4 ? rowSum(a, b, row, 4) + valueAt(b, row, 4) : rowSum(a, b, row, col);
}

function rowSum(a: ColorMatrix, b: ColorMatrix, row: number, col: number): number {
  return [0, 1, 2, 3].reduce((sum, k) => sum + valueAt(b, row, k) * valueAt(a, k, col), 0);
}

function valueAt(matrix: ColorMatrix, row: number, col: number): number {
  return matrix[row * 5 + col] ?? 0;
}

function brightnessMatrix(params: CustomFilterParams): ColorMatrix {
  const factor = 1 + params.brightness / 100;
  return [factor, 0, 0, 0, 0, 0, factor, 0, 0, 0, 0, 0, factor, 0, 0, 0, 0, 0, 1, 0];
}

function contrastMatrix(params: CustomFilterParams): ColorMatrix {
  const factor = 1 + params.contrast / 100;
  const offset = (1 - factor) / 2;
  return [factor, 0, 0, 0, offset, 0, factor, 0, 0, offset, 0, 0, factor, 0, offset, 0, 0, 0, 1, 0];
}

function warmthMatrix(params: CustomFilterParams): ColorMatrix {
  const red = 1 + params.warmth / 300;
  const blue = 1 - params.warmth / 300;
  return [red, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, blue, 0, 0, 0, 0, 0, 1, 0];
}

function saturationMatrix(params: CustomFilterParams): ColorMatrix {
  const factor = 1 + params.saturation / 100;
  const rows = [...luma.keys()].flatMap((channel) => [...saturationRow(factor, channel), 0, 0]);
  return [...rows, 0, 0, 0, 1, 0];
}

function saturationRow(factor: number, channel: number): number[] {
  return luma.map((weight, index) => weight * (1 - factor) + (index === channel ? factor : 0));
}

function monoMatrix(params: CustomFilterParams): ColorMatrix {
  const gray = saturationMatrix({ ...params, saturation: -100 });
  const amount = params.mono / 100;
  return identity.map((value, index) => value + ((gray[index] ?? value) - value) * amount);
}
